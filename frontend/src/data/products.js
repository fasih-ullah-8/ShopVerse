import p_img1 from '../assets/p_img1.png'
import p_img2_1 from '../assets/p_img2_1.png'
import p_img3 from '../assets/p_img3.png'
import p_img7 from '../assets/p_img7.png'
import p_img13 from '../assets/p_img13.png'
import p_img14 from '../assets/p_img14.png'

const products = [
    {
        _id: 'shopverse-women-cotton-top',
        name: 'Women Cotton Everyday Top',
        description: 'A soft, breathable cotton top with a classic round neck. Easy to style for everyday comfort.',
        price: 100,
        image: [p_img1],
        category: 'Women',
        subCategory: 'Topwear',
        sizes: ['S', 'M', 'L'],
        date: 1716634345448,
        bestseller: true
    },
    {
        _id: 'shopverse-men-cotton-tee',
        name: 'Men Pure Cotton T-shirt',
        description: 'A lightweight cotton T-shirt with a relaxed feel and timeless fit for casual wear.',
        price: 200,
        image: [p_img2_1],
        category: 'Men',
        subCategory: 'Topwear',
        sizes: ['M', 'L', 'XL'],
        date: 1716621345448,
        bestseller: true
    },
    {
        _id: 'shopverse-kids-cotton-top',
        name: 'Kids Round Neck Cotton Top',
        description: 'A comfy, easy-care cotton top made for all-day play and everyday outings.',
        price: 220,
        image: [p_img3],
        category: 'Kids',
        subCategory: 'Topwear',
        sizes: ['S', 'M', 'L'],
        date: 1716234545448,
        bestseller: true
    },
    {
        _id: 'shopverse-men-tapered-trousers',
        name: 'Men Tapered Fit Trousers',
        description: 'Smart, comfortable trousers with a tapered silhouette that works from weekdays to weekends.',
        price: 190,
        image: [p_img7],
        category: 'Men',
        subCategory: 'Bottomwear',
        sizes: ['S', 'M', 'L', 'XL'],
        date: 1716621542448,
        bestseller: false
    },
    {
        _id: 'shopverse-women-casual-top',
        name: 'Women Casual Cotton Top',
        description: 'A versatile cotton staple with a simple silhouette, perfect for layering or wearing on its own.',
        price: 130,
        image: [p_img13],
        category: 'Women',
        subCategory: 'Topwear',
        sizes: ['S', 'M', 'L', 'XL'],
        date: 1716625545448,
        bestseller: false
    },
    {
        _id: 'shopverse-boys-cotton-tee',
        name: 'Boys Pure Cotton T-shirt',
        description: 'A soft, breathable everyday tee designed for comfort through school days and playtime.',
        price: 160,
        image: [p_img14],
        category: 'Kids',
        subCategory: 'Topwear',
        sizes: ['S', 'M', 'L', 'XL'],
        date: 1716626645448,
        bestseller: false
    }
]

export default products
