#include "server.h"
#include <stdio.h>
#include <unistd.h>
int main(int argc,char **argv) {
    if(argc!=2 || nl_start(argv[1]))return 1;
    puts("ready");fflush(stdout);
    for(;;)pause();
}
