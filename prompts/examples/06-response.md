```javascript
const products = await prisma.product.findMany({
  where: {
    price: {
      gt: 500
    }
  }
});