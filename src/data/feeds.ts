export interface RSSFeed {
  id: number;
  title: string;
  url: string;
  favicon: string;
  lastUpdate: string;
}

export interface RSSItem {
  id: number;
  feedId: number;
  title: string;
  link: string;
  pubDate: string;
  description: string;
  read: boolean;
}

export const feeds: RSSFeed[] = [
  {
    id: 1,
    title: "Hacker News",
    url: "https://news.ycombinator.com/rss",
    favicon: "https://news.ycombinator.com/favicon.ico",
    lastUpdate: "2024-05-15T10:30:00Z"
  },
  {
    id: 2,
    title: "LWN.net",
    url: "https://lwn.net/headlines/rss",
    favicon: "https://lwn.net/favicon.ico",
    lastUpdate: "2024-05-14T16:45:00Z"
  },
  {
    id: 3,
    title: "The Register",
    url: "https://www.theregister.com/security/headlines.atom",
    favicon: "https://www.theregister.com/favicon.ico",
    lastUpdate: "2024-05-15T08:15:00Z"
  },
  {
    id: 4,
    title: "ArsTechnica",
    url: "https://feeds.arstechnica.com/arstechnica/index",
    favicon: "https://arstechnica.com/favicon.ico",
    lastUpdate: "2024-05-15T09:22:00Z"
  },
  {
    id: 5,
    title: "Schneier on Security",
    url: "https://www.schneier.com/feed/atom",
    favicon: "https://www.schneier.com/favicon.ico",
    lastUpdate: "2024-05-13T14:10:00Z"
  }
];

export const feedItems: RSSItem[] = [
  {
    id: 1,
    feedId: 1,
    title: "Researchers discover new side-channel attack affecting modern CPUs",
    link: "https://example.com/article1",
    pubDate: "2024-05-15T08:30:00Z",
    description: "Security researchers have identified a novel side-channel attack that can leak sensitive data from CPU caches.",
    read: false
  },
  {
    id: 2,
    feedId: 1,
    title: "Linux 6.4 released with improved AMD GPU support",
    link: "https://example.com/article2",
    pubDate: "2024-05-15T07:15:00Z",
    description: "The latest Linux kernel version brings significant improvements for AMD graphics cards and new filesystem features.",
    read: true
  },
  {
    id: 3,
    feedId: 2,
    title: "Security implications of the new HTTP/3 protocol",
    link: "https://example.com/article3",
    pubDate: "2024-05-14T21:40:00Z",
    description: "An analysis of potential security issues and benefits of HTTP/3 as adoption increases across the web.",
    read: false
  },
  {
    id: 4,
    feedId: 3,
    title: "Major cloud provider suffers outage affecting thousands of services",
    link: "https://example.com/article4",
    pubDate: "2024-05-15T05:20:00Z",
    description: "A configuration error led to widespread service disruptions across multiple regions for a leading cloud provider.",
    read: false
  },
  {
    id: 5,
    feedId: 4,
    title: "New open-source tool simplifies Kubernetes deployment for small teams",
    link: "https://example.com/article5",
    pubDate: "2024-05-14T16:10:00Z",
    description: "A newly released tool aims to reduce the complexity of managing Kubernetes clusters for development teams.",
    read: true
  },
  {
    id: 6,
    feedId: 5,
    title: "Analysis: The state of encryption in 2024",
    link: "https://example.com/article6",
    pubDate: "2024-05-13T12:45:00Z",
    description: "A comprehensive look at current encryption standards and emerging threats to data security.",
    read: false
  },
  {
    id: 7,
    feedId: 2,
    title: "Optimizing database performance for high-traffic applications",
    link: "https://example.com/article7",
    pubDate: "2024-05-14T14:30:00Z",
    description: "Practical strategies for improving database performance when dealing with millions of transactions.",
    read: false
  },
  {
    id: 8,
    feedId: 3,
    title: "Researchers demonstrate quantum advantage in machine learning task",
    link: "https://example.com/article8",
    pubDate: "2024-05-15T02:15:00Z",
    description: "A team of researchers has shown a practical quantum advantage for a specific machine learning classification problem.",
    read: true
  }
];
