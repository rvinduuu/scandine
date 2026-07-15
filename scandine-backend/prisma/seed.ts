import { PrismaClient, BillingCycle } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const plans = [
    {
      name: 'Basic',
      priceCents: 1500,
      billingCycle: BillingCycle.MONTHLY,
      itemLimit: 40,
      tableLimit: 6,
      staffLimit: 1,
      featuresJson: {
        onlinePayments: false,
        smsNotifications: false,
        branding: 'basic',
        analytics: 'daily-summary',
      },
    },
    {
      name: 'Professional',
      priceCents: 3900,
      billingCycle: BillingCycle.MONTHLY,
      itemLimit: 200,
      tableLimit: 25,
      staffLimit: 5,
      featuresJson: {
        onlinePayments: true,
        smsNotifications: true,
        branding: 'full',
        analytics: 'weekly-monthly-reports',
      },
    },
    {
      name: 'Premium',
      priceCents: 8900,
      billingCycle: BillingCycle.MONTHLY,
      itemLimit: null,
      tableLimit: null,
      staffLimit: null,
      featuresJson: {
        onlinePayments: true,
        smsNotifications: true,
        whatsappNotifications: true,
        branding: 'white-label',
        analytics: 'advanced-with-export',
        multiBranch: true,
      },
    },
  ];

  for (const plan of plans) {
    await prisma.subscriptionPlan.upsert({
      where: { name: plan.name },
      update: plan,
      create: plan,
    });
  }

  // eslint-disable-next-line no-console
  console.log(`Seeded ${plans.length} subscription plans.`);
}

main()
  .catch((e) => {
    // eslint-disable-next-line no-console
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
