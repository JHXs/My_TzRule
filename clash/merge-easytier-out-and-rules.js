function main(config) {
    const name = "[自建]easytier-out";

    // EasyTier 网段及远程局域网
    const networks = [
        "10.144.144.0/24",
        "192.168.1.0/24"
    ];

    // EasyTier 出站配置
    const easytier = {
        name: name,
        type: "easytier",
        "network-name": "你的网络名称",
        "network-secret": "你的网络密码",
        hostname: "linux-et",
        dhcp: true,
        udp: true,
        "ip-version": "ipv6-prefer",
        peers: [
            "tcp://你的节点:11010",
            "udp://你的节点:11010"
        ]
    };

    // 注入出站，避免重复
    config.proxies = [
        ...(config.proxies || []).filter(p => p.name !== name),
        easytier
    ];

    // 生成分流规则
    const rules = networks.map(
        network => `IP-CIDR,${network},${name},no-resolve`
    );

    // 优先匹配 EasyTier 规则
    config.rules = [...new Set([
        ...rules,
        ...(config.rules || [])
    ])];

    return config;
}
