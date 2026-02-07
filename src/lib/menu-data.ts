export type Category = "Coffee" | "Brunch" | "Pastries";
export type Tag = "Vegan" | "Gluten-Free" | "Dairy-Free" | "Nut-Free";

export interface MenuItem {
    id: string;
    name: string;
    price: string;
    description: string;
    image: string;
    category: Category;
    tags?: Tag[];
    isVegan?: boolean;
    isGF?: boolean;
    badge?: string;
    badgeIcon?: "star" | "clock" | "flame" | "leaf";
    badgeColor?: string;
}

export const menuData: MenuItem[] = [
    // Artisanal Coffee
    {
        id: "c1",
        name: "Signature Espresso",
        price: "$4.50",
        description: "Double shot of our house-roasted organic beans with notes of dark chocolate and citrus.",
        image: "/images/menu/espresso.jpg",
        category: "Coffee",
        tags: ["Vegan"],
        isVegan: true,
    },
    {
        id: "c2",
        name: "Oat Milk Velvet Latte",
        price: "$6.25",
        description: "Smooth micro-foam paired with our signature espresso and premium oat milk.",
        image: "/images/menu/latte.jpg",
        category: "Coffee",
        tags: ["Vegan", "Dairy-Free"],
        isVegan: true,
    },
    {
        id: "c3",
        name: "Cold Brew Classic",
        price: "$5.50",
        description: "Slow-steeped for 18 hours for maximum smoothness and low acidity.",
        image: "/images/menu/cold_brew.jpg",
        category: "Coffee",
        tags: ["Vegan", "Gluten-Free"],
        isVegan: true,
        isGF: true,
    },
    // Elevated Brunch
    {
        id: "b1",
        name: "Artisan Avocado Toast",
        price: "$14.00",
        description: "Sourdough bread topped with mashed Hass avocado, poached organic egg, and smoked paprika flakes.",
        image: "/images/menu/avocado_toast.jpg",
        category: "Brunch",
        tags: ["Vegan", "Nut-Free"],
        isVegan: true,
    },
    {
        id: "b2",
        name: "Quinoa Power Bowl",
        price: "$16.50",
        description: "Roasted seasonal veggies, organic quinoa, tahini dressing, and toasted pepitas.",
        image: "/images/menu/quinoa_bowl.jpg",
        category: "Brunch",
        tags: ["Vegan", "Gluten-Free", "Dairy-Free"],
        isVegan: true,
        isGF: true,
    },
    {
        id: "b3",
        name: "Greek Yogurt Parfait",
        price: "$11.25",
        description: "Creamy Greek yogurt, house-made gluten-free granola, and fresh seasonal berries.",
        image: "/images/menu/yogurt_parfait.jpg",
        category: "Brunch",
        tags: ["Gluten-Free"],
        isGF: true,
    },
    // Artisan Pastries
    {
        id: "p1",
        name: "Almond Croissant",
        price: "$5.25",
        description: "Buttery, flaky, and golden brown with toasted almond slivers.",
        image: "/images/menu/croissant.jpg",
        category: "Pastries",
        tags: ["Nut-Free"],
    },
    {
        id: "p2",
        name: "Lemon Poppyseed",
        price: "$5.50",
        description: "Zesty lemon glaze over a moist, tender sponge cake.",
        image: "/images/menu/lemon_poppyseed.jpg",
        category: "Pastries",
        tags: ["Nut-Free", "Dairy-Free"],
    },
    {
        id: "p3",
        name: "Artisan Scone",
        price: "$4.95",
        description: "Traditional scone served with clotted cream and jam.",
        image: "/images/menu/scone.jpg",
        category: "Pastries",
        tags: ["Nut-Free"],
    },
    {
        id: "p4",
        name: "Vegan GF Brownie",
        price: "$6.00",
        description: "Rich dark chocolate brownie that is both vegan and gluten-free.",
        image: "/images/menu/brownie.jpg",
        category: "Pastries",
        tags: ["Vegan", "Gluten-Free"],
        isVegan: true,
        isGF: true,
    },
];

export const specialsData: MenuItem[] = [
    {
        id: "s1",
        name: "Spiced Autumn Latte",
        price: "$6.50",
        description: "House-made pumpkin spice reduction blended with organic espresso and steamed oat milk, topped with a dusting of roasted nutmeg.",
        image: "/images/menu/latte.jpg",
        category: "Coffee",
        tags: ["Vegan"],
        isVegan: true,
        badge: "Chef's Choice",
        badgeIcon: "star",
        badgeColor: "bg-secondary text-white",
    },
    {
        id: "s2",
        name: "Honey Glazed Fig Toast",
        price: "$14.00",
        description: "Thick-cut sourdough topped with whipped ricotta, fresh mission figs, orange blossom honey, and toasted pistachios.",
        image: "/images/menu/fig_toast.jpg",
        category: "Brunch",
        tags: ["Nut-Free"],
        badge: "Limited Time",
        badgeIcon: "clock",
        badgeColor: "bg-primary text-white",
    },
    {
        id: "s3",
        name: "Truffle Mushroom Omelette",
        price: "$18.50",
        description: "Three farm-fresh eggs with wild sautéed mushrooms, aged gruyère, and a drizzle of premium white truffle oil.",
        image: "/images/menu/mushroom_omelette.jpg",
        category: "Brunch",
        tags: ["Gluten-Free"],
        isGF: true,
        badge: "Best Seller",
        badgeIcon: "flame",
        badgeColor: "bg-[#1e1e1e] text-white",
    },
    {
        id: "s4",
        name: "Rosemary Cold Brew",
        price: "$5.75",
        description: "24-hour steeped Ethiopian cold brew infused with fresh rosemary and a hint of grapefruit zest for a refreshing finish.",
        image: "/images/menu/cold_brew.jpg",
        category: "Coffee",
        tags: ["Vegan"],
        isVegan: true,
        badge: "Limited Time",
        badgeIcon: "clock",
        badgeColor: "bg-primary text-white",
    },
    {
        id: "s5",
        name: "Salmon Benedict",
        price: "$22.00",
        description: "Pouched eggs on toasted brioche with house-cured salmon, fresh dill, capers, and silky lemon-hollandaise sauce.",
        image: "/images/menu/salmon_benedict.jpg",
        category: "Brunch",
        tags: ["Nut-Free"],
        badge: "Chef's Choice",
        badgeIcon: "star",
        badgeColor: "bg-secondary text-white",
    },
    {
        id: "s6",
        name: "Lavender White Mocha",
        price: "$6.25",
        description: "A delicate blend of white chocolate and culinary-grade lavender syrup, balanced with our smooth medium roast espresso.",
        image: "/images/menu/lavender_mocha.jpg",
        category: "Coffee",
        tags: ["Dairy-Free"],
        badge: "Seasonal",
        badgeIcon: "leaf",
        badgeColor: "bg-primary text-white",
    },
];

export const allSearchableData = [...menuData, ...specialsData];
