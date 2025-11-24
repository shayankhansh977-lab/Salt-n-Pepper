import React, { useState } from 'react';
import { MenuItem } from '../types';

const menuItems: MenuItem[] = [
  // Starters
  { id: 1, name: "Truffle Arancini", description: "Crispy risotto balls with truffle oil and parmesan aioli.", price: "$12", category: "Starter" },
  { id: 2, name: "Beef Carpaccio", description: "Thinly sliced raw beef, capers, arugula, shaved parmesan.", price: "$16", category: "Starter" },
  { id: 3, name: "Burrata Salad", description: "Heirloom tomatoes, fresh burrata, basil pesto, balsamic glaze.", price: "$15", category: "Starter" },
  // Mains
  { id: 4, name: "Pan-Seared Scallops", description: "Cauliflower purée, crispy pancetta, truffle oil.", price: "$28", category: "Main" },
  { id: 5, name: "Wagyu Beef Burger", description: "Brioche bun, aged cheddar, caramelized onions, truffle fries.", price: "$24", category: "Main" },
  { id: 6, name: "Herb-Crusted Lamb Rack", description: "Roasted root vegetables, red wine reduction.", price: "$32", category: "Main" },
  { id: 7, name: "Wild Mushroom Risotto", description: "Arborio rice, porcini mushrooms, parmesan crisp.", price: "$22", category: "Main" },
  // Desserts
  { id: 8, name: "Chocolate Lava Cake", description: "Molten center, vanilla bean ice cream, berries.", price: "$12", category: "Dessert" },
  { id: 9, name: "Lemon Tart", description: "Meringue torchée, raspberry coulis.", price: "$10", category: "Dessert" },
  { id: 10, name: "Tiramisu", description: "Espresso soaked ladyfingers, mascarpone cream.", price: "$11", category: "Dessert" },
  // Drinks
  { id: 11, name: "Old Fashioned", description: "Bourbon, bitters, orange peel.", price: "$14", category: "Drink" },
  { id: 12, name: "Artisan Lemonade", description: "Fresh lemon, mint, crushed ice.", price: "$6", category: "Drink" },
];

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Starter' | 'Main' | 'Dessert' | 'Drink'>('All');

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const categories = ['All', 'Starter', 'Main', 'Dessert', 'Drink'];

  return (
    <div className="pt-10 pb-20 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl font-bold text-secondary mb-4">Our Menu</h1>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
          <p className="mt-4 text-stone-600">Seasonally inspired, locally sourced.</p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-secondary text-white shadow-lg transform scale-105'
                  : 'bg-white text-stone-600 border border-stone-200 hover:border-primary hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-lg p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-stone-100 group"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-serif text-xl font-bold text-secondary group-hover:text-primary transition-colors">
                  {item.name}
                </h3>
                <span className="font-sans font-semibold text-primary text-lg">
                  {item.price}
                </span>
              </div>
              <p className="text-stone-500 leading-relaxed text-sm">
                {item.description}
              </p>
              <span className="inline-block mt-4 text-xs font-bold text-stone-400 uppercase tracking-wide border border-stone-200 px-2 py-1 rounded">
                {item.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;