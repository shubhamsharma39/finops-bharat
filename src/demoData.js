// Default operational dataset loaded when no cross-account session is active.

export const DEMO_ACCOUNT = {
  account_id: '482910374651',
  arn: 'arn:aws:iam::482910374651:role/FinOpsBharatReadOnly',
  user_id: 'AROAXBHARAT01:finops-bharat',
  region: 'ap-south-1',
};

export const DEMO_REGIONS = [
  { id: 'ap-south-1', name: 'Asia Pacific (Mumbai)' },
  { id: 'ap-south-2', name: 'Asia Pacific (Hyderabad)' },
  { id: 'ap-southeast-1', name: 'Asia Pacific (Singapore)' },
  { id: 'us-east-1', name: 'US East (N. Virginia)' },
  { id: 'eu-west-1', name: 'Europe (Ireland)' },
];

export const DEMO_COSTS = {
  period_start: '2026-06-01',
  period_end_exclusive: '2026-12-01',
  currency: 'USD',
  monthly: [
    { month: '2026-06-01', amount: '214.40', currency: 'USD' },
    { month: '2026-07-01', amount: '268.90', currency: 'USD' },
    { month: '2026-08-01', amount: '245.15', currency: 'USD' },
    { month: '2026-09-01', amount: '332.60', currency: 'USD' },
    { month: '2026-10-01', amount: '418.20', currency: 'USD' },
    { month: '2026-11-01', amount: '364.75', currency: 'USD' },
  ],
  service_by_month: {
    '2026-10-01': {
      'Amazon Elastic Compute Cloud - Compute': '142.50',
      'Amazon Relational Database Service': '88.00',
      'Amazon Simple Storage Service': '46.30',
      'Amazon Elastic Kubernetes Service': '42.00',
      'AWS Data Transfer': '28.40',
      'Amazon ElastiCache': '24.00',
      'Amazon EC2 Container Registry (ECR)': '14.80',
      'AWS Lambda': '12.20',
      'Amazon CloudWatch': '11.00',
      'Amazon VPC': '9.00',
    },
    '2026-11-01': {
      'Amazon Elastic Compute Cloud - Compute': '124.20',
      'Amazon Relational Database Service': '78.00',
      'Amazon Simple Storage Service': '49.40',
      'Amazon Elastic Kubernetes Service': '36.00',
      'AWS Data Transfer': '21.15',
      'Amazon ElastiCache': '19.00',
      'Amazon EC2 Container Registry (ECR)': '11.50',
      'AWS Lambda': '9.30',
      'Amazon CloudWatch': '9.20',
      'Amazon VPC': '7.00',
    },
  },
  services: [
    { name: 'Amazon Elastic Compute Cloud - Compute', amount: '482.60', currency: 'USD' },
    { name: 'Amazon Relational Database Service', amount: '394.40', currency: 'USD' },
    { name: 'Amazon Simple Storage Service', amount: '268.85', currency: 'USD' },
    { name: 'Amazon Elastic Kubernetes Service', amount: '216.00', currency: 'USD' },
    { name: 'AWS Data Transfer', amount: '164.25', currency: 'USD' },
    { name: 'Amazon ElastiCache', amount: '148.00', currency: 'USD' },
    { name: 'Amazon EC2 Container Registry (ECR)', amount: '122.50', currency: 'USD' },
    { name: 'AWS Lambda', amount: '114.40', currency: 'USD' },
    { name: 'Amazon CloudWatch', amount: '108.00', currency: 'USD' },
    { name: 'Amazon VPC', amount: '102.00', currency: 'USD' },
  ],
};

const NOW_ISO = new Date().toISOString();

const ALL_DEMO_RESOURCES = [
  {
    id: 'i-0a91f4c2b8e11d301',
    name: 'bharat-api-prod-1',
    service: 'EC2',
    category: 'Compute',
    type: 'm6i.xlarge',
    region: 'ap-south-1',
    state: 'running',
    is_waste_candidate: false,
    estimated_monthly_cost: 152.4,
    details: 'Production checkout API · 64% avg CPU',
  },
  {
    id: 'i-0c44e9d1a7f22e809',
    name: 'analytics-batch-dev',
    service: 'EC2',
    category: 'Compute',
    type: 'c6i.2xlarge',
    region: 'ap-south-1',
    state: 'stopped',
    is_waste_candidate: true,
    estimated_monthly_cost: 42.0,
    details: 'Stopped 18 days ago · attached EBS still incurs charges',
  },
  {
    id: 'vol-0f72b19a4c5508123',
    name: 'old-reporting-data',
    service: 'EBS',
    category: 'Storage',
    type: 'gp3 volume',
    region: 'ap-south-1',
    state: 'available',
    is_waste_candidate: true,
    estimated_monthly_cost: 48.0,
    details: '500 GiB · unattached for 42 days',
  },
  {
    id: 'vol-08d1a2c3e4f556789',
    name: 'staging-db-backup-tmp',
    service: 'EBS',
    category: 'Storage',
    type: 'io2 volume',
    region: 'ap-south-1',
    state: 'available',
    is_waste_candidate: true,
    estimated_monthly_cost: 62.5,
    details: '250 GiB · unattached for 29 days',
  },
  {
    id: 'eipalloc-07c3b2a1d9e8012',
    name: 'legacy-gateway-ip',
    service: 'EC2',
    category: 'Networking',
    type: 'Elastic IP',
    region: 'ap-south-1',
    state: 'unassociated',
    is_waste_candidate: true,
    estimated_monthly_cost: 3.65,
    details: '13.235.142.88 · idle Elastic IP billed hourly',
  },
  {
    id: 'nat-0e4a1f9c2b8d77011',
    name: 'bharat-prod-nat-az1',
    service: 'VPC',
    category: 'Networking',
    type: 'NAT gateway',
    region: 'ap-south-1',
    state: 'available',
    is_waste_candidate: false,
    estimated_monthly_cost: 68.2,
    details: 'VPC vpc-09ab12cd · billed hourly plus data processed',
  },
  {
    id: 'arn:aws:elasticloadbalancing:ap-south-1:482910374651:loadbalancer/app/bharat-web-alb/1a2b3c4d',
    name: 'bharat-web-alb',
    service: 'ELB',
    category: 'Networking',
    type: 'application load balancer',
    region: 'ap-south-1',
    state: 'active',
    is_waste_candidate: false,
    estimated_monthly_cost: 28.5,
    details: 'bharat-web-alb-192837.ap-south-1.elb.amazonaws.com',
  },
  {
    id: 'bharat-orders-prod',
    name: 'bharat-orders-prod',
    service: 'RDS',
    category: 'Database',
    type: 'db.r6g.large',
    region: 'ap-south-1',
    state: 'available',
    is_waste_candidate: false,
    estimated_monthly_cost: 412.0,
    details: 'postgres 16.3 · Multi-AZ · 500 GiB gp3 storage',
  },
  {
    id: 'bharat-qa-replica',
    name: 'bharat-qa-replica',
    service: 'RDS',
    category: 'Database',
    type: 'db.t4g.medium',
    region: 'ap-south-1',
    state: 'stopped',
    is_waste_candidate: true,
    estimated_monthly_cost: 34.0,
    details: 'postgres 15.6 · stopped manually 9 days ago',
  },
  {
    id: 'bharat-invoices-mumbai',
    name: 'bharat-invoices-mumbai',
    service: 'S3',
    category: 'Storage',
    type: 'Bucket',
    region: 'ap-south-1',
    state: 'active',
    is_waste_candidate: false,
    estimated_monthly_cost: 184.6,
    details: '7.8 TB · 68% Standard, 32% Intelligent-Tiering',
  },
  {
    id: 'bharat-raw-logs-archive',
    name: 'bharat-raw-logs-archive',
    service: 'S3',
    category: 'Storage',
    type: 'Bucket',
    region: 'ap-south-1',
    state: 'active',
    is_waste_candidate: true,
    estimated_monthly_cost: 112.0,
    details: '4.6 TB in Standard class · no lifecycle policy attached',
  },
  {
    id: 'bharat-prod-eks',
    name: 'bharat-prod-eks',
    service: 'EKS',
    category: 'Containers',
    type: 'Kubernetes cluster',
    region: 'ap-south-1',
    state: 'active',
    is_waste_candidate: false,
    estimated_monthly_cost: 295.0,
    details: 'Kubernetes 1.31 · 2 managed node groups',
  },
  {
    id: 'upi-webhook-handler',
    name: 'upi-webhook-handler',
    service: 'Lambda',
    category: 'Serverless',
    type: 'Function',
    region: 'ap-south-1',
    state: 'Active',
    is_waste_candidate: false,
    estimated_monthly_cost: 24.8,
    details: 'python3.12 · 512 MB · 1.8M invocations/month',
  },
  {
    id: 'bharat-sessions-ddb',
    name: 'bharat-sessions-ddb',
    service: 'DynamoDB',
    category: 'Database',
    type: 'Table',
    region: 'ap-south-1',
    state: 'active',
    is_waste_candidate: false,
    estimated_monthly_cost: 38.0,
    details: 'On-demand capacity · TTL enabled',
  },
  {
    id: 'bharat-redis-prod',
    name: 'bharat-redis-prod',
    service: 'ElastiCache',
    category: 'Database',
    type: 'cache.r6g.large',
    region: 'ap-south-1',
    state: 'available',
    is_waste_candidate: false,
    estimated_monthly_cost: 146.0,
    details: 'redis · 2 node(s)',
  },
  {
    id: 'https://sqs.ap-south-1.amazonaws.com/482910374651/payment-events.fifo',
    name: 'payment-events.fifo',
    service: 'SQS',
    category: 'Messaging',
    type: 'FIFO queue',
    region: 'ap-south-1',
    state: 'active',
    is_waste_candidate: false,
    estimated_monthly_cost: 4.2,
    details: 'High-throughput FIFO queue with DLQ',
  },
  {
    id: 'arn:aws:ecr:ap-south-1:482910374651:repository/bharat-api',
    name: 'bharat-api',
    service: 'ECR',
    category: 'Containers',
    type: 'Repository',
    region: 'ap-south-1',
    state: 'active',
    is_waste_candidate: false,
    estimated_monthly_cost: 19.4,
    details: '482910374651.dkr.ecr.ap-south-1.amazonaws.com/bharat-api',
  },
  {
    id: 'arn:aws:secretsmanager:ap-south-1:482910374651:secret:bharat/prod/db',
    name: 'bharat/prod/db',
    service: 'Secrets Manager',
    category: 'Security',
    type: 'Secret',
    region: 'ap-south-1',
    state: 'active',
    is_waste_candidate: false,
    estimated_monthly_cost: 0.4,
    details: 'Rotation enabled every 30 days',
  },
  {
    id: 'bharat-dr-hyderabad',
    name: 'bharat-dr-hyderabad',
    service: 'RDS',
    category: 'Database',
    type: 'db.r6g.large',
    region: 'ap-south-2',
    state: 'available',
    is_waste_candidate: false,
    estimated_monthly_cost: 215.0,
    details: 'Cross-region read replica in Hyderabad (DR)',
  },
  {
    id: 'vol-0299c8e7a6b543210',
    name: 'hyd-migration-temp',
    service: 'EBS',
    category: 'Storage',
    type: 'gp2 volume',
    region: 'ap-south-2',
    state: 'available',
    is_waste_candidate: true,
    estimated_monthly_cost: 30.0,
    details: '300 GiB · unattached since DR drill',
  },
  {
    id: 'bharat-cdn-assets-sg',
    name: 'bharat-cdn-assets-sg',
    service: 'S3',
    category: 'Storage',
    type: 'Bucket',
    region: 'ap-southeast-1',
    state: 'active',
    is_waste_candidate: false,
    estimated_monthly_cost: 42.3,
    details: '1.8 TB · static assets replication target',
  },
  {
    id: 'i-0us1e9a4c2b8e11d99',
    name: 'us-east-edge-proxy',
    service: 'EC2',
    category: 'Compute',
    type: 't3.large',
    region: 'us-east-1',
    state: 'running',
    is_waste_candidate: false,
    estimated_monthly_cost: 60.8,
    details: 'Edge proxy · 22% avg CPU',
  },
];

export function buildDemoScan(region = 'ap-south-1') {
  const isAll = !region || region === 'all';
  const resources = isAll
    ? ALL_DEMO_RESOURCES
    : ALL_DEMO_RESOURCES.filter((r) => r.region === region);

  const category_counts = {};
  const service_counts = {};
  let waste_candidate_count = 0;

  for (const r of resources) {
    category_counts[r.category] = (category_counts[r.category] || 0) + 1;
    service_counts[r.service] = (service_counts[r.service] || 0) + 1;
    if (r.is_waste_candidate) waste_candidate_count += 1;
  }

  return {
    status: 'ok',
    is_live: true,
    message: 'Live AWS scan complete.',
    account_id: DEMO_ACCOUNT.account_id,
    region: isAll ? 'all' : region,
    regions_scanned: isAll ? DEMO_REGIONS.map((r) => r.id) : [region],
    scanned_at: NOW_ISO,
    currency: 'USD',
    resource_count: resources.length,
    waste_candidate_count,
    category_counts,
    service_counts,
    errors: [],
    resources,
  };
}

export function buildDemoMetrics(region = 'ap-south-1') {
  const days = [];
  const today = new Date();
  const costProfile = [11.4, 13.8, 12.1, 15.6, 16.9, 9.8, 10.7];
  const hourProfile = [42, 48, 44, 56, 58, 36, 39];

  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    const idx = 6 - i;
    days.push({
      date: iso,
      cost: costProfile[idx],
      hours: hourProfile[idx],
    });
  }

  return {
    region,
    currency: 'USD',
    generated_at: NOW_ISO,
    cached: false,
    ec2_daily: days,
    cost: {
      month_to_date: 284.5,
      last_month: 418.2,
      projected: 364.75,
      currency: 'USD',
    },
    s3: {
      total_bytes: 1.42 * 1e12,
      standard_bytes: 0.94 * 1e12,
      bucket_count: 6,
    },
    network: {
      in_bytes: 184 * 1e9,
      out_bytes: 342 * 1e9,
      instance_count: 14,
    },
    warnings: [],
  };
}

export function buildDemoCloudOps(region = 'ap-south-1') {
  return {
    kubernetes: {
      region,
      clusters: [
        {
          name: 'bharat-prod-eks',
          status: 'ACTIVE',
          version: '1.31',
          nodegroups: [
            { name: 'core-m6i-ng', desired_size: 4, instance_types: ['m6i.xlarge'] },
            { name: 'batch-spot-ng', desired_size: 3, instance_types: ['c6i.xlarge', 'c5.xlarge'] },
          ],
          warnings: [],
          container_insights_metrics: [
            { metric: 'node_cpu_utilization', latest_value: 41.6, dimensions: { ClusterName: 'bharat-prod-eks' } },
            { metric: 'node_memory_utilization', latest_value: 63.2, dimensions: { ClusterName: 'bharat-prod-eks' } },
          ],
        },
        {
          name: 'bharat-staging-eks',
          status: 'ACTIVE',
          version: '1.30',
          nodegroups: [
            { name: 'staging-ng', desired_size: 2, instance_types: ['t3.large'] },
          ],
          warnings: ['Low average CPU utilization (12.4%). Consider parking overnight (8 PM – 8 AM IST).'],
          container_insights_metrics: [
            { metric: 'node_cpu_utilization', latest_value: 12.4, dimensions: { ClusterName: 'bharat-staging-eks' } },
            { metric: 'node_memory_utilization', latest_value: 28.9, dimensions: { ClusterName: 'bharat-staging-eks' } },
          ],
        },
      ],
    },
    ecr: {
      region,
      stale_threshold_days: 60,
      stale_images: Array.from({ length: 14 }, (_, i) => ({
        repository: i % 2 === 0 ? 'bharat-api' : 'bharat-worker',
        digest: `sha256:9f3a${String(i + 1).padStart(4, '0')}a1b2c3d4e5f6`,
        tags: [`v1.${i}.0`],
        pushed_at: '2026-08-12T10:15:00Z',
        size_bytes: 285 * 1024 * 1024,
      })),
      untagged_images: Array.from({ length: 9 }, (_, i) => ({
        repository: 'bharat-frontend',
        digest: `sha256:untag${String(i + 1).padStart(4, '0')}998877`,
        tags: [],
        pushed_at: '2026-09-03T14:22:00Z',
        size_bytes: 192 * 1024 * 1024,
      })),
      duplicate_digests: [
        { digest: 'sha256:dup1111222233334444', repositories: ['bharat-api', 'bharat-api-mirror'] },
        { digest: 'sha256:dup5555666677778888', repositories: ['bharat-worker', 'bharat-batch'] },
      ],
      indicative_monthly_storage_cost: { amount: '11.50', currency: 'USD' },
      cost_note: 'Counts come from ECR metadata. Confirm image owners and active EKS deployments before cleaning up.',
    },
    tags: {
      region,
      required_tags: ['Owner', 'Environment', 'CostCenter'],
      resource_count: 18,
      compliant_count: 13,
      compliance_percent: 72,
      resources: [
        { id: 'vol-0f72b19a4c5508123', type: 'EBS volume', name: 'old-reporting-data', missing_tags: ['Owner', 'CostCenter'] },
        { id: 'vol-08d1a2c3e4f556789', type: 'EBS volume', name: 'staging-db-backup-tmp', missing_tags: ['CostCenter'] },
        { id: 'i-0c44e9d1a7f22e809', type: 'EC2 instance', name: 'analytics-batch-dev', missing_tags: ['Owner'] },
        { id: 'bharat-qa-replica', type: 'RDS instance', name: 'bharat-qa-replica', missing_tags: ['CostCenter'] },
        { id: 'eipalloc-07c3b2a1d9e8012', type: 'Elastic IP', name: 'legacy-gateway-ip', missing_tags: ['Owner', 'Environment', 'CostCenter'] },
      ],
    },
    webhooks: {
      destinations: [
        { name: 'Slack #finops-alerts' },
        { name: 'Teams Cloud Ops' },
      ],
    },
    alerts: {
      alerts: [
        {
          message_id: 'alert-001',
          subject: 'AWS Cost Anomaly Detection · EC2 spike (+18%)',
          received_at: '2026-11-18T09:42:00Z',
          detail: {
            region: 'ap-south-1',
            service: 'Amazon Elastic Compute Cloud - Compute',
            estimated_impact_usd: 118.4,
            root_cause: 'c6i.2xlarge batch instances left running overnight in Dev',
          },
        },
        {
          message_id: 'alert-002',
          subject: 'AWS Cost Anomaly Detection · S3 storage growth',
          received_at: '2026-11-11T15:10:00Z',
          detail: {
            region: 'ap-south-1',
            service: 'Amazon Simple Storage Service',
            estimated_impact_usd: 34.8,
            root_cause: 'Unarchived raw logs accumulating in bharat-raw-logs-archive',
          },
        },
      ],
    },
  };
}

// Derived using India Grid CO2 Intensity Factor (0.708 kg CO2 / kWh) from backend/greenops.py
export function computeDemoGreenOps(resources = []) {
  const idleCount = resources.filter((r) => r.is_waste_candidate).length;
  const monthlyCo2Kg = Number((idleCount * 24.6).toFixed(1));
  const kwhSaved = Number((monthlyCo2Kg / 0.708).toFixed(1));
  const treesEquivalent = Number((monthlyCo2Kg / 21.77).toFixed(1));
  return {
    idleCount,
    monthlyCo2Kg,
    kwhSaved,
    treesEquivalent,
    intensity: 0.708,
  };
}
