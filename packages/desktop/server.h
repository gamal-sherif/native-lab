#ifndef NATIVE_LAB_SERVER_H
#define NATIVE_LAB_SERVER_H
#define NL_PORT 41873
#define NL_HOME "http://127.0.0.1:41873/index.html"
// Starts an IPv4 loopback-only static server in this process. Returns zero on success.
int nl_start(const char *root);
#endif
