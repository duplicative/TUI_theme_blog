export interface Post {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  tags: string[];
}

export const posts: Post[] = [
  {
    id: 1,
    title: "Linux Kernel Optimization Techniques",
    excerpt: "Exploring advanced kernel optimization for high-performance systems.",
    content: `# Linux Kernel Optimization Techniques

When working with high-performance systems, the kernel configuration becomes critical. This post explores methods to fine-tune your Linux kernel for optimal performance.

## CPU Scheduler Tuning

The default CFS (Completely Fair Scheduler) works well for general purposes, but can be optimized:

\`\`\`bash
# Set scheduler priority for real-time processes
echo 99 > /proc/sys/kernel/sched_rt_runtime_us
\`\`\`

## Memory Management

Adjust the swappiness to reduce disk I/O:

\`\`\`bash
# Lower swappiness value
echo 10 > /proc/sys/vm/swappiness
\`\`\`

## Network Stack Optimization

Increase the TCP buffer sizes for high-bandwidth networks:

\`\`\`bash
echo 'net.core.rmem_max=16777216' >> /etc/sysctl.conf
echo 'net.core.wmem_max=16777216' >> /etc/sysctl.conf
sysctl -p
\`\`\`

Remember that all optimizations should be tested in your specific environment before being deployed to production.`,
    date: "2024-05-15",
    category: "Operating Systems",
    tags: ["linux", "performance", "kernel", "optimization"]
  },
  {
    id: 2,
    title: "Containerization vs. Virtual Machines",
    excerpt: "Analyzing the trade-offs between containers and VMs for modern infrastructure.",
    content: `# Containerization vs. Virtual Machines

This post compares containerization technologies like Docker with traditional virtual machines.

## Resource Efficiency

Containers share the host OS kernel, making them more lightweight:

\`\`\`
┌───────────┐ ┌───────────┐
│ App A     │ │ App B     │
├───────────┤ ├───────────┤
│ Bins/Libs │ │ Bins/Libs │
├───────────┴─┴───────────┤
│       Docker Engine      │
├─────────────────────────┤
│         Host OS         │
├─────────────────────────┤
│       Infrastructure     │
└─────────────────────────┘
\`\`\`

## Security Considerations

VMs provide stronger isolation through the hypervisor:

\`\`\`
┌───────────┐ ┌───────────┐
│ App A     │ │ App B     │
├───────────┤ ├───────────┤
│ Guest OS  │ │ Guest OS  │
├───────────┴─┴───────────┤
│        Hypervisor       │
├─────────────────────────┤
│         Host OS         │
├─────────────────────────┤
│       Infrastructure     │
└─────────────────────────┘
\`\`\`

The choice between containers and VMs depends on your specific requirements for isolation, performance, and management.`,
    date: "2024-04-28",
    category: "Virtualization",
    tags: ["docker", "kubernetes", "virtualization", "containers"]
  },
  {
    id: 3,
    title: "Securing SSH: Best Practices",
    excerpt: "Hardening SSH configurations to protect your servers from attackers.",
    content: `# Securing SSH: Best Practices

SSH is the primary method for remote server administration. Let's explore how to make it more secure.

## Key-based Authentication

Disable password authentication and use SSH keys:

\`\`\`bash
# In /etc/ssh/sshd_config
PasswordAuthentication no
PubkeyAuthentication yes
\`\`\`

## Change Default Port

Changing the default port reduces automated attacks:

\`\`\`bash
# In /etc/ssh/sshd_config
Port 2222
\`\`\`

## Implement Fail2Ban

Automatically block IPs with repeated failed login attempts:

\`\`\`bash
sudo apt install fail2ban
sudo systemctl enable fail2ban
sudo systemctl start fail2ban
\`\`\`

## Use SSH Config for Multiple Servers

Create aliases for your servers:

\`\`\`bash
# In ~/.ssh/config
Host production
    HostName 192.168.1.100
    User admin
    Port 2222
    IdentityFile ~/.ssh/id_rsa_prod
\`\`\`

These measures significantly reduce the attack surface of your SSH service.`,
    date: "2024-05-02",
    category: "Security",
    tags: ["ssh", "security", "linux", "servers"]
  },
  {
    id: 4,
    title: "Building Resilient Microservices",
    excerpt: "Architectural patterns for fault-tolerant microservice systems.",
    content: `# Building Resilient Microservices

Microservices need to be designed for resiliency. Here are key patterns to implement:

## Circuit Breaker Pattern

Prevent cascading failures when downstream services fail:

\`\`\`javascript
// Example using Netflix Hystrix
const command = new HystrixCommand({
  run: function() {
    return apiClient.getData();
  },
  fallback: function() {
    return cachedData;
  }
});

const result = await command.execute();
\`\`\`

## Bulkhead Pattern

Isolate components to prevent failures from spreading:

\`\`\`
┌─────────────────────────┐
│ Service                 │
├───────┬───────┬─────────┤
│ Pool A │ Pool B │ Pool C │
└───────┴───────┴─────────┘
\`\`\`

## Health Checks

Implement comprehensive health monitoring:

\`\`\`javascript
app.get('/health', (req, res) => {
  const status = {
    service: 'OK',
    database: dbConnection.isConnected() ? 'OK' : 'FAILING',
    cache: cacheClient.isAvailable() ? 'OK' : 'FAILING',
    uptime: process.uptime()
  };
  
  const isHealthy = Object.values(status).every(s => s === 'OK');
  res.status(isHealthy ? 200 : 503).json(status);
});
\`\`\`

These patterns help build systems that can withstand partial failures.`,
    date: "2024-04-10",
    category: "Architecture",
    tags: ["microservices", "architecture", "resilience", "distributed-systems"]
  },
  {
    id: 5,
    title: "Network Monitoring with Prometheus",
    excerpt: "Setting up comprehensive network monitoring using Prometheus and Grafana.",
    content: `# Network Monitoring with Prometheus

Prometheus offers powerful monitoring capabilities for modern networks. Here's how to set it up:

## Installing Prometheus

Deploy Prometheus using Docker:

\`\`\`yaml
# docker-compose.yml
version: '3'
services:
  prometheus:
    image: prom/prometheus
    ports:
      - "9090:9090"
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml
\`\`\`

## Basic Configuration

Create a configuration file:

\`\`\`yaml
# prometheus.yml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'prometheus'
    static_configs:
      - targets: ['localhost:9090']
  
  - job_name: 'node'
    static_configs:
      - targets: ['node-exporter:9100']
\`\`\`

## Adding Grafana

Visualize metrics with Grafana:

\`\`\`yaml
# Add to docker-compose.yml
grafana:
  image: grafana/grafana
  ports:
    - "3000:3000"
  depends_on:
    - prometheus
\`\`\`

## Alert Configuration

Set up alerting rules:

\`\`\`yaml
# prometheus-rules.yml
groups:
- name: example
  rules:
  - alert: HighCPULoad
    expr: 100 - (avg by(instance) (irate(node_cpu_seconds_total{mode="idle"}[5m])) * 100) > 80
    for: 5m
    labels:
      severity: warning
    annotations:
      summary: High CPU load
\`\`\`

This setup provides the foundation for comprehensive infrastructure monitoring.`,
    date: "2024-05-10",
    category: "Monitoring",
    tags: ["prometheus", "grafana", "monitoring", "observability"]
  }
];
