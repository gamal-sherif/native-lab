#ifdef __APPLE__
#define _DARWIN_C_SOURCE
#endif
#define _POSIX_C_SOURCE 200809L
#include "server.h"
#include <arpa/inet.h>
#include <ctype.h>
#include <errno.h>
#include <fcntl.h>
#include <netinet/in.h>
#include <pthread.h>
#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <strings.h>
#include <sys/socket.h>
#include <sys/stat.h>
#include <sys/time.h>
#include <unistd.h>

static int rootfd, listener;
static pthread_mutex_t mutex = PTHREAD_MUTEX_INITIALIZER;
static unsigned waiting;

static int sendall(int fd, const void *bytes, size_t n) {
    const char *p = bytes;
    while(n) {
        ssize_t w = send(fd,p,n,0);
        if(w<0 && errno==EINTR) continue;
        if(w<=0) return -1;
        n-=w; p+=w;
    }
    return 0;
}
static const char *mime(const char *path) {
    const char *e = strrchr(path,'.'); if(!e) return "application/octet-stream";
    if(!strcmp(e,".html")) return "text/html; charset=utf-8";
    if(!strcmp(e,".js")) return "text/javascript; charset=utf-8";
    if(!strcmp(e,".css")) return "text/css; charset=utf-8";
    if(!strcmp(e,".json")) return "application/json";
    if(!strcmp(e,".webmanifest")) return "application/manifest+json";
    if(!strcmp(e,".svg")) return "image/svg+xml";
    if(!strcmp(e,".png")) return "image/png";
    if(!strcmp(e,".webp")) return "image/webp";
    if(!strcmp(e,".woff2")) return "font/woff2";
    if(!strcmp(e,".woff")) return "font/woff";
    if(!strcmp(e,".wasm")) return "application/wasm";
    if(!strcmp(e,".txt")) return "text/plain; charset=utf-8";
    return "application/octet-stream";
}
static void fail(int fd,int status,const char *message) {
    char head[256]; int n=snprintf(head,sizeof(head),
        "HTTP/1.1 %d %s\r\nConnection: close\r\nContent-Length: 0\r\n\r\n",status,message);
    if(n>0 && n<(int)sizeof(head)) sendall(fd,head,(size_t)n);
}
static int valid_host(char *request) {
    char *line=strstr(request,"\r\n");
    unsigned count=0;
    while(line && line[2] && line[2]!='\r') {
        line+=2; char *end=strstr(line,"\r\n"); if(!end) return 0;
        if(!strncasecmp(line,"Host:",5)) {
            char *p=line+5; while(p<end && (*p==' ' || *p=='\t'))p++;
            if(end-p!=15 || memcmp(p,"127.0.0.1:41873",15)) return 0;
            count++;
        }
        line=end;
    }
    return count==1;
}
static void serve(int fd) {
    struct timeval tv={4,0};
    setsockopt(fd,SOL_SOCKET,SO_RCVTIMEO,&tv,sizeof(tv));
    setsockopt(fd,SOL_SOCKET,SO_SNDTIMEO,&tv,sizeof(tv));
    char req[16384]; size_t used=0;
    while(used<sizeof(req)-1) {
        ssize_t n=recv(fd,req+used,sizeof(req)-1-used,0);
        if(n<=0) return;
        used+=(size_t)n; req[used]=0;
        if(strstr(req,"\r\n\r\n"))break;
    }
    if(!strstr(req,"\r\n\r\n") || !valid_host(req)) {fail(fd,400,"Bad Request");return;}
    char method[8],path[1024],version[16];
    if(sscanf(req,"%7s %1023s %15s",method,path,version)!=3 ||
       (strcmp(method,"GET")&&strcmp(method,"HEAD")) ||
       strcmp(version,"HTTP/1.1")) {fail(fd,400,"Bad Request");return;}
    if(path[0]!='/' || strstr(path,"..")) {fail(fd,404,"Not Found");return;}
    for(char *p=path+1;*p;p++) if(!isalnum((unsigned char)*p)&& !strchr("/._-",*p)) {fail(fd,404,"Not Found");return;}
    const char *name=path[1]?path+1:"index.html";
    int file=openat(rootfd,name,O_RDONLY|O_NONBLOCK|O_NOFOLLOW);
    struct stat st;
    if(file<0 || fstat(file,&st) || !S_ISREG(st.st_mode)) {if(file>=0) close(file);fail(fd,404,"Not Found");return;}
    char head[512];
    int n=snprintf(head,sizeof(head),"HTTP/1.1 200 OK\r\nContent-Type: %s\r\nContent-Length: %lld\r\nConnection: close\r\nCache-Control: no-store\r\nX-Content-Type-Options: nosniff\r\nCross-Origin-Resource-Policy: same-origin\r\n\r\n",mime(name),(long long)st.st_size);
    if(n>0 && n<(int)sizeof(head) && !sendall(fd,head,(size_t)n) && !strcmp(method,"GET")){
        char buf[32768]; ssize_t r; while((r=read(file,buf,sizeof(buf)))>0) if(sendall(fd,buf,(size_t)r))break;
    }
    close(file);
}
static void *client(void *arg) {
    int fd=*(int*)arg; free(arg); serve(fd); close(fd);
    pthread_mutex_lock(&mutex);waiting--;pthread_mutex_unlock(&mutex);return NULL;
}
static void *loop(void *arg) {
    (void)arg;
    for(;;) {
        int fd=accept(listener,NULL,NULL); if(fd<0){if(errno==EINTR)continue;break;}
        pthread_mutex_lock(&mutex);
        if(waiting>=64){pthread_mutex_unlock(&mutex);close(fd);continue;}
        waiting++;pthread_mutex_unlock(&mutex);
        int *p=malloc(sizeof(*p)); pthread_t t;
        if(p){*p=fd;if(!pthread_create(&t,NULL,client,p)){pthread_detach(t);continue;}free(p);}
        close(fd);pthread_mutex_lock(&mutex);waiting--;pthread_mutex_unlock(&mutex);
    }
    return NULL;
}
int nl_start(const char *root) {
    rootfd=open(root,O_RDONLY|O_DIRECTORY);if(rootfd<0)return -1;
    signal(SIGPIPE,SIG_IGN);
    listener=socket(AF_INET,SOCK_STREAM,0);
    if(listener<0){close(rootfd);return -1;}
    int one=1;setsockopt(listener,SOL_SOCKET,SO_REUSEADDR,&one,sizeof(one));
    struct sockaddr_in addr={0};addr.sin_family=AF_INET;addr.sin_port=htons(NL_PORT);addr.sin_addr.s_addr=htonl(INADDR_LOOPBACK);
    pthread_t t;
    if(bind(listener,(struct sockaddr*)&addr,sizeof(addr)) || listen(listener,32) || pthread_create(&t,NULL,loop,NULL)){
        close(listener);close(rootfd);return -1;
    }
    pthread_detach(t);return 0;
}
