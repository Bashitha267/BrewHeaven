import React, { useState } from 'react';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('breakfast');

  const categories = [
    { id: 'breakfast', name: 'Breakfast' },
    { id: 'lunch', name: 'Lunch' },
    { id: 'coffee', name: 'Coffee' },
    { id: 'beverages', name: 'Beverages' },
  ];

  const menuItems = {
    breakfast: [
      { 
        name: 'Classic Eggs Benedict', 
        price: '$14.99', 
        description: 'Poached eggs on English muffins with hollandaise sauce',
        image: 'https://images.pexels.com/photos/725992/pexels-photo-725992.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'Avocado Toast', 
        price: '$12.99', 
        description: 'Multigrain bread topped with fresh avocado, tomatoes, and feta',
        image: 'https://images.pexels.com/photos/1351238/pexels-photo-1351238.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'Pancake Stack', 
        price: '$11.99', 
        description: 'Three fluffy pancakes with maple syrup and fresh berries',
        image: 'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'Breakfast Burrito', 
        price: '$13.99', 
        description: 'Scrambled eggs, bacon, cheese, and potatoes wrapped in a tortilla',
        image: 'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'French Toast', 
        price: '$10.99', 
        description: 'Thick-cut brioche with cinnamon and vanilla, served with syrup',
        image: 'https://images.pexels.com/photos/103124/pexels-photo-103124.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'Granola Bowl', 
        price: '$9.99', 
        description: 'House-made granola with yogurt and seasonal fruit',
        image: 'https://images.pexels.com/photos/704971/pexels-photo-704971.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
    ],
    lunch: [
      { 
        name: 'Grilled Chicken Sandwich', 
        price: '$15.99', 
        description: 'Herb-marinated chicken with lettuce, tomato, and aioli',
        image: 'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'Caesar Salad', 
        price: '$12.99', 
        description: 'Romaine lettuce, parmesan, croutons, and classic caesar dressing',
        image: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'Quinoa Buddha Bowl', 
        price: '$14.99', 
        description: 'Quinoa, roasted vegetables, avocado, and tahini dressing',
        image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'Club Sandwich', 
        price: '$13.99', 
        description: 'Turkey, bacon, lettuce, tomato, and mayo on toasted bread',
        image: 'https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'Soup & Salad Combo', 
        price: '$11.99', 
        description: 'Daily soup with a side salad of your choice',
        image: 'https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'Margherita Flatbread', 
        price: '$13.99', 
        description: 'Fresh mozzarella, tomatoes, and basil on crispy flatbread',
        image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
    ],
    coffee: [
      { 
        name: 'Espresso', 
        price: '$3.50', 
        description: 'Rich, concentrated shot of our signature blend',
        image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'Cappuccino', 
        price: '$4.99', 
        description: 'Espresso with steamed milk and thick foam',
        image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'Latte', 
        price: '$5.49', 
        description: 'Espresso with steamed milk and light foam',
        image: 'https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'Americano', 
        price: '$4.25', 
        description: 'Espresso diluted with hot water',
        image: 'https://images.pexels.com/photos/374885/pexels-photo-374885.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'Mocha', 
        price: '$5.99', 
        description: 'Espresso with chocolate syrup and steamed milk',
        image: 'https://images.pexels.com/photos/341523/pexels-photo-341523.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'Cold Brew', 
        price: '$4.75', 
        description: 'Smooth, cold-extracted coffee served over ice',
        image: 'https://images.pexels.com/photos/1251175/pexels-photo-1251175.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
    ],
    beverages: [
      { 
        name: 'Fresh Orange Juice', 
        price: '$4.99', 
        description: 'Freshly squeezed oranges',
        image: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'Green Smoothie', 
        price: '$6.99', 
        description: 'Spinach, banana, mango, and coconut water',
        image: 'https://images.pexels.com/photos/616833/pexels-photo-616833.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'Iced Tea', 
        price: '$3.99', 
        description: 'House-brewed black tea served over ice',
        image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'Hot Chocolate', 
        price: '$4.99', 
        description: 'Rich chocolate with whipped cream',
        image: 'https://images.pexels.com/photos/982612/pexels-photo-982612.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'Kombucha', 
        price: '$5.49', 
        description: 'Probiotic fermented tea, rotating flavors',
        image: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      { 
        name: 'Sparkling Water', 
        price: '$2.99', 
        description: 'Premium sparkling water with lime',
        image: 'https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
    ],
  };

  return (
    <div className="py-16 bg-amber-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Our Menu</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our carefully crafted selection of delicious food and beverages
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center mb-12 gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full text-lg font-semibold transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-amber-600 text-white shadow-lg transform scale-105'
                  : 'bg-white text-gray-700 hover:bg-amber-100 hover:text-amber-700'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-amber-600 text-white px-3 py-1 rounded-full font-bold text-lg shadow-lg">
                  {item.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.name}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 mb-6">
            Ready to try our delicious offerings?
          </p>
          <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105">
            Reserve Your Table
          </button>
        </div>
      </div>
    </div>
  );
};

export default Menu;