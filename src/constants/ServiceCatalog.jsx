import React from 'react';
import { 
  Server, Database, HardDrive, TrendingUp, Activity, Globe, MessageSquare,
  Brain, Briefcase, Users, Terminal, Monitor, Gamepad2, Settings, Video,
  ArrowRightLeft, Layers, Wrench, Shield, ClipboardList
} from 'lucide-react';

export const SERVICE_CATALOG = [
  {
    category: "Featured Products",
    icon: < TrendingUp className="w-4 h-4 text-yellow-500" />,
    items: [
      { type: 'ec2', label: 'Amazon EC2', sub: 'Virtual Servers' },
      { type: 's3', label: 'Amazon S3', sub: 'Scalable Storage' },
      { type: 'rds', label: 'Amazon RDS', sub: 'Managed Relational DB' }
    ]
  },
  {
    category: "Analytics",
    icon: <Activity className="w-4 h-4 text-purple-500" />,
    items: [
      { type: 'kinesis', label: 'Amazon Kinesis', sub: 'Real-time Data Streaming' },
      { type: 'redshift', label: 'Amazon Redshift', sub: 'Data Warehousing' }
    ]
  },
  {
    category: "Application Integration",
    icon: <MessageSquare className="w-4 h-4 text-pink-500" />,
    items: [
      { type: 'sqs', label: 'Amazon SQS', sub: 'Managed Message Queues' },
      { type: 'sns', label: 'Amazon SNS', sub: 'Pub/Sub Messaging' }
    ]
  },
  {
    category: "Artificial Intelligence",
    icon: <Brain className="w-4 h-4 text-rose-500" />,
    items: [
      { type: 'rekognition', label: 'Amazon Rekognition', sub: 'Image/Video Analysis' },
      { type: 'polly', label: 'Amazon Polly', sub: 'Text-to-Speech' }
    ]
  },
  {
    category: "Business Applications",
    icon: <Briefcase className="w-4 h-4 text-amber-600" />,
    items: [
      { type: 'connect', label: 'Amazon Connect', sub: 'Cloud Contact Center' },
      { type: 'chime', label: 'Amazon Chime', sub: 'Communications' }
    ]
  },
  {
    category: "Compute",
    icon: <Server className="w-4 h-4 text-orange-500" />,
    items: [
      { type: 'ec2', label: 'Amazon EC2', sub: 'Virtual Servers' },
      { type: 'lambda', label: 'AWS Lambda', sub: 'Serverless Functions' },
      { type: 'fargate', label: 'AWS Fargate', sub: 'Serverless Containers' }
    ]
  },
  {
    category: "Customer Experience",
    icon: <Users className="w-4 h-4 text-teal-500" />,
    items: [
      { type: 'pinpoint', label: 'Amazon Pinpoint', sub: 'Marketing Communications' },
      { type: 'ses', label: 'Amazon SES', sub: 'Email Sending Service' }
    ]
  },
  {
    category: "Databases",
    icon: <Database className="w-4 h-4 text-blue-500" />,
    items: [
      { type: 'rds', label: 'Amazon RDS', sub: 'SQL Database' },
      { type: 'dynamodb', label: 'Amazon DynamoDB', sub: 'NoSQL Database' },
      { type: 'elasticache', label: 'Amazon ElastiCache', sub: 'Redis/Memcached' }
    ]
  },
  {
    category: "Developer Tools",
    icon: <Terminal className="w-4 h-4 text-slate-800" />,
    items: [
      { type: 'codebuild', label: 'AWS CodeBuild', sub: 'Build & Test' },
      { type: 'codepipeline', label: 'AWS CodePipeline', sub: 'CI/CD Pipelines' }
    ]
  },
  {
    category: "End User Computing",
    icon: <Monitor className="w-4 h-4 text-cyan-600" />,
    items: [
      { type: 'workspaces', label: 'Amazon WorkSpaces', sub: 'Desktop-as-a-Service' },
      { type: 'appstream', label: 'AppStream 2.0', sub: 'App Streaming' }
    ]
  },
  {
    category: "Game Tech",
    icon: <Gamepad2 className="w-4 h-4 text-violet-600" />,
    items: [
      { type: 'gamelift', label: 'Amazon GameLift', sub: 'Dedicated Game Servers' }
    ]
  },
  {
    category: "Management Tools",
    icon: <Settings className="w-4 h-4 text-gray-500" />,
    items: [
      { type: 'config', label: 'AWS Config', sub: 'Resource Inventory' },
      { type: 'systems_manager', label: 'Systems Manager', sub: 'Operational Data' }
    ]
  },
  {
    category: "Media Services",
    icon: <Video className="w-4 h-4 text-sky-500" />,
    items: [
      { type: 'mediaconvert', label: 'MediaConvert', sub: 'File-based Video Transcoding' }
    ]
  },
  {
    category: "Migration & Modernization",
    icon: <ArrowRightLeft className="w-4 h-4 text-emerald-600" />,
    items: [
      { type: 'dms', label: 'Database Migration', sub: 'Database Migration Service' },
      { type: 'datasync', label: 'AWS DataSync', sub: 'Data Transfer' }
    ]
  },
  {
    category: "Multicloud & Hybrid",
    icon: <Layers className="w-4 h-4 text-indigo-400" />,
    items: [
      { type: 'outposts', label: 'AWS Outposts', sub: 'On-premise Compute' },
      { type: 'eks_anywhere', label: 'EKS Anywhere', sub: 'Kubernetes Hybrid' }
    ]
  },
  {
    category: "Networking & Content Delivery",
    icon: <Globe className="w-4 h-4 text-indigo-500" />,
    items: [
      { type: 'cloudfront', label: 'Amazon CloudFront', sub: 'CDN' },
      { type: 'nat_gateway', label: 'VPC NAT Gateway', sub: 'Network Address Translation' },
      { type: 'elb', label: 'Elastic Load Balancing', sub: 'Traffic Distribution' }
    ]
  },
  {
    category: "Operations",
    icon: <Wrench className="w-4 h-4 text-orange-700" />,
    items: [
      { type: 'cloudwatch', label: 'Amazon CloudWatch', sub: 'Observability & Logs' },
      { type: 'xray', label: 'AWS X-Ray', sub: 'Trace Analysis' }
    ]
  },
  {
    category: "Security & Identity",
    icon: <Shield className="w-4 h-4 text-slate-600" />,
    items: [
      { type: 'kms', label: 'AWS KMS', sub: 'Key Management' },
      { type: 'waf', label: 'AWS WAF', sub: 'Web App Firewall' }
    ]
  },
  {
    category: "Storage",
    icon: <HardDrive className="w-4 h-4 text-green-500" />,
    items: [
      { type: 's3', label: 'Amazon S3', sub: 'Object Storage' },
      { type: 'ebs', label: 'Amazon EBS', sub: 'Block Storage' },
    ]
  },
  {
    category: "Supply Chain",
    icon: <ClipboardList className="w-4 h-4 text-amber-800" />,
    items: [
      { type: 'supply_chain', label: 'AWS Supply Chain', sub: 'SCM Application' }
    ]
  }
];