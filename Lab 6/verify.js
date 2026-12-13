const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  // 1. Вставка нової нотатки до угоди (нова таблиця deal_notes)
  const note = await prisma.dealNote.create({
    data: {
      dealId: 2,
      authorId: 2,
      content: 'Клієнт підтвердив умови договору та погодив графік впровадження.',
    },
  });
  console.log('Створено нотатку до угоди:', note);

  // 2. Вибірка активних товарів (нове поле is_active у таблиці products)
  const activeProducts = await prisma.product.findMany({
    where: { isActive: true },
    orderBy: { id: 'asc' },
  });
  console.log('Активні товари в каталозі:', activeProducts);

  // 3. Вибірка угод разом із клієнтом, менеджером та нотатками
  const dealsWithNotes = await prisma.deal.findMany({
    include: {
      client: true,
      manager: { select: { id: true, fullName: true, role: true } },
      notes: true,
    },
    orderBy: { id: 'asc' },
  });
  console.log('Угоди з деталями та нотатками:', JSON.stringify(dealsWithNotes, null, 2));
}

main()
  .catch((error) => {
    console.error('Помилка перевірки Prisma Client:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
