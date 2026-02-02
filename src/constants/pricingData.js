/**
 * COMPREHENSIVE PRICING DATA
 * Acts as a simulated database for unit economics.
 */
export const PRICING_DATA = {
    // Complex Tiered Services
    ec2: {
        't3.micro': { hourly: 0.0104, flat: 5.00, label: 't3.micro (2 vCPU, 1GB)' },
        't3.small': { hourly: 0.0208, flat: 7.0, label: 't3.small (2 vCPU, 2GB)' },
        't3.medium': { hourly: 0.0416, flat: 14.0, label: 't3.medium (2 vCPU, 4GB)' },
        'm5.large': { hourly: 0.096, flat: 40.0, label: 'm5.large (2 vCPU, 8GB)' },
        'm5.xlarge': { hourly: 0.192, flat: 70.0, label: 'm5.xlarge (4 vCPU, 16GB)' },
        'c5.xlarge': { hourly: 0.17, flat: 80.00, label: 'c5.xlarge (4 vCPU, 8GB)' },
        'r5.2xlarge': { hourly: 0.504, flat: 250.00, label: 'r5.2xlarge (8 vCPU, 64GB)' },
        'g4dn.xlarge': { hourly: 0.526, flat: 300.00, label: 'g4dn.xlarge (GPU)' },
    },
    rds: {
        'db.t3.micro': { hourly: 0.017, flat: 15.00 },
        'db.t3.small': { hourly: 0.034, flat: 24.0 },
        'db.t3.medium': { hourly: 0.068, flat: 48.0 },
        'db.m5.large': { hourly: 0.138, flat: 60.00 },
        'db.r5.xlarge': { hourly: 0.48, flat: 200.00 },
    },
    // Unit Based Services
    units: {
        // Compute & Containers
        lambda: { price: 0.20, unit: '1M Reqs', label: 'Requests' },
        fargate: { price: 0.04044, unit: 'vCPU/Hr', label: 'vCPU Hours' },
        // Storage
        s3_std: { price: 0.023, unit: 'GB', label: 'Storage' },
        s3_glacier: { price: 0.004, unit: 'GB', label: 'Archive' },
        ebs_gp3: { price: 0.08, unit: 'GB', label: 'Provisioned' },
        // Database
        dynamodb_storage: { price: 0.25, unit: 'GB', label: 'Data' },
        elasticache: { price: 0.016, unit: 'Node/Hr', label: 'Cache Node' },
        // Networking
        nat_gateway: { price: 0.045, unit: 'Hour', label: 'Gateway uptime' },
        cloudfront: { price: 0.085, unit: 'GB', label: 'Data Transfer' },
        elb: { price: 0.0225, unit: 'Hour', label: 'Load Balancer' },
        // Analytics
        kinesis: { price: 0.015, unit: 'Shard/Hr', label: 'Shards' },
        redshift: { price: 0.25, unit: 'Node/Hr', label: 'Node Compute' },
        // AI
        rekognition: { price: 1.00, unit: '1k Images', label: 'Image Analysis' },
        polly: { price: 4.00, unit: '1M Chars', label: 'Text-to-Speech' },
        // Integration
        sqs: { price: 0.40, unit: '1M Reqs', label: 'Message Queue' },
        sns: { price: 0.50, unit: '1M Reqs', label: 'Notifications' },
        // Security
        kms: { price: 1.00, unit: 'Key/Mo', label: 'Key Storage' },
        waf: { price: 5.00, unit: 'Web ACL', label: 'Rules' },
        // Media & Game
        mediaconvert: { price: 0.017, unit: 'Minute', label: 'Video Transcoding' },
        gamelift: { price: 1.50, unit: 'Instance/Hr', label: 'Game Server' },
        // Business Applications
        connect: { price: 0.018, unit: 'Minute', label: 'Voice Usage' },
        chime: { price: 3.00, unit: 'User/Day', label: 'Pro Users' },
        // Customer Experience
        pinpoint: { price: 0.0012, unit: '1k Events', label: 'Events' },
        ses: { price: 0.10, unit: '1k Emails', label: 'Emails Sent' },
        // Developer Tools
        codebuild: { price: 0.005, unit: 'Minute', label: 'Build Time' },
        codepipeline: { price: 1.00, unit: 'Pipeline', label: 'Active Pipeline' },
        // End User Computing
        workspaces: { price: 25.00, unit: 'User/Mo', label: 'Virtual Desktops' },
        appstream: { price: 0.10, unit: 'Hour', label: 'Streaming' },
        // Management Tools
        config: { price: 0.003, unit: 'Item', label: 'Config Items' },
        systems_manager: { price: 5.00, unit: 'Instance', label: 'Adv. Instances' },
        // Migration
        dms: { price: 0.02, unit: 'Hour', label: 'Instance Hours' },
        datasync: { price: 0.0125, unit: 'GB', label: 'Data Transfer' },
        // Multicloud
        outposts: { price: 500.00, unit: 'Rack/Mo', label: 'Rack Unit (Est)' },
        eks_anywhere: { price: 0.10, unit: 'Cluster/Hr', label: 'Cluster Mgmt' },
        // Operations
        cloudwatch: { price: 0.50, unit: 'GB', label: 'Log Ingestion' },
        xray: { price: 5.00, unit: '1M Traces', label: 'Traces Recorded' },
        // Supply Chain
        supply_chain: { price: 10.00, unit: 'GB', label: 'Data Storage' },
    }
};