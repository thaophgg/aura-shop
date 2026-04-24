import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    // 1. Xóa dữ liệu cũ để tránh lỗi "Unique constraint"
    await prisma.productImage.deleteMany();
    await prisma.product.deleteMany();
    await prisma.category.deleteMany();

    // 2. Tạo Categories mẫu
    const catClothing = await prisma.category.create({
        data: { name: 'Clothing', slug: 'clothing' },
    });

    const catAccessories = await prisma.category.create({
        data: { name: 'Accessories', slug: 'accessories' },
    });

    // 3. Tạo Products mẫu (Phục vụ AURA_FEAT_01)
    const products = [
        {
            name: 'Aura Minimalist Tee',
            slug: 'aura-minimalist-tee', // Đây là cái sẽ hiện trên URL
            description: 'Chất liệu cotton 100% hữu cơ, form dáng minimalist.',
            price: 35,
            categoryId: catClothing.id,
            images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab'],
        },
        {
            name: 'Signature Aura Cap',
            slug: 'signature-aura-cap',
            description: 'Mũ lưỡi trai phong cách tối giản, thêu logo Aura tinh tế.',
            price: 25,
            categoryId: catAccessories.id,
            images: ['https://images.unsplash.com/photo-1588850561407-ed78c282e89b'],
        },
    ];

    for (const p of products) {
        await prisma.product.create({
            data: {
                name: p.name,
                slug: p.slug,
                description: p.description,
                price: p.price,
                categoryId: p.categoryId,
                images: {
                    create: p.images.map(url => ({ url })) // Tạo liên kết bảng ProductImage
                }
            },
        });
    }

    console.log('✅ Đã nạp dữ liệu mẫu thành công!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });