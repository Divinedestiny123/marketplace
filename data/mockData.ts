export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  distance: string;
  seller: Seller;
  description: string;
  condition: string;
  location: string;
  isNegotiable: boolean;
  postedDate: string;
}

export interface Seller {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  verified: boolean;
  joinedDate: string;
  totalSales: number;
}

export interface Message {
  id: string;
  text: string;
  senderId: string;
  timestamp: string;
  type: 'text' | 'offer' | 'system' | 'location';
  offerAmount?: number;
  offerStatus?: 'pending' | 'accepted' | 'countered' | 'declined';
}

export interface Conversation {
  id: string;
  productId: string;
  productTitle: string;
  productImage: string;
  productPrice: number;
  sellerId: string;
  sellerName: string;
  sellerAvatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: Message[];
  status: 'active' | 'negotiating' | 'agreed';
  negotiatedPrice?: number;
}

export interface Order {
  id: string;
  productId: string;
  productTitle: string;
  productImage: string;
  buyerName: string;
  buyerAvatar: string;
  price: number;
  status: 'to_confirm' | 'to_ship' | 'shipped' | 'delivered' | 'completed';
  orderDate: string;
  deliveryAddress?: string;
}

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'electronics', label: 'Electronics' },
  { id: 'furniture', label: 'Furniture' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'sports', label: 'Sports' },
  { id: 'books', label: 'Books' },
  { id: 'home', label: 'Home' },
];

export const sellers: Seller[] = [
  { id: 's1', name: 'Marcus Thompson', avatar: '', rating: 4.8, verified: true, joinedDate: 'Jan 2023', totalSales: 47 },
  { id: 's2', name: 'Sarah Jenkins', avatar: '', rating: 4.9, verified: true, joinedDate: 'Mar 2022', totalSales: 89 },
  { id: 's3', name: 'Alex Johnson', avatar: '', rating: 4.5, verified: false, joinedDate: 'Aug 2023', totalSales: 12 },
  { id: 's4', name: 'Liam Wilson', avatar: '', rating: 4.7, verified: true, joinedDate: 'Jun 2023', totalSales: 34 },
  { id: 's5', name: 'Marcus Chan', avatar: '', rating: 4.6, verified: true, joinedDate: 'Nov 2022', totalSales: 56 },
];

export const products: Product[] = [
  {
    id: 'p1', title: 'iPhone 13 Pro Max', price: 650, image: 'https://picsum.photos/seed/iphone/400/400',
    category: 'electronics', distance: '0.3 miles', seller: sellers[0],
    description: 'Lightly used iPhone 13 Pro Max in excellent condition. 256GB storage, Sierra Blue color. Comes with original box and charger. Battery health at 92%.',
    condition: 'Excellent', location: 'Brooklyn, NY 11201', isNegotiable: true, postedDate: '2 days ago',
  },
  {
    id: 'p2', title: 'Emerald Velvet Sofa', price: 299, image: 'https://picsum.photos/seed/sofa/400/400',
    category: 'furniture', distance: '1.7 miles', seller: sellers[1],
    description: 'Beautiful emerald green velvet sofa in great condition. Perfect for a living room or studio apartment. Seats 3 comfortably.',
    condition: 'Good', location: 'Manhattan, NY 10003', isNegotiable: true, postedDate: '5 days ago',
  },
  {
    id: 'p3', title: 'Vintage Denim Jacket', price: 45, image: 'https://picsum.photos/seed/jacket/400/400',
    category: 'fashion', distance: '0.8 miles', seller: sellers[2],
    description: 'Classic vintage denim jacket, size M. Authentic distressed look with original brass buttons. Great for layering.',
    condition: 'Good', location: 'Williamsburg, NY 11211', isNegotiable: true, postedDate: '1 day ago',
  },
  {
    id: 'p4', title: 'Mountain Bike 2023', price: 350, image: 'https://picsum.photos/seed/bike/400/400',
    category: 'sports', distance: '2.1 miles', seller: sellers[3],
    description: 'Trek mountain bike, 2023 model. 21-speed, aluminum frame. Perfect for trails and city riding. Includes helmet and lock.',
    condition: 'Like New', location: 'Queens, NY 11101', isNegotiable: true, postedDate: '3 days ago',
  },
  {
    id: 'p5', title: 'Minimalist Lamp', price: 35, originalPrice: 55, image: 'https://picsum.photos/seed/lamp/400/400',
    category: 'home', distance: '3.1 miles', seller: sellers[4],
    description: 'Modern minimalist desk lamp with adjustable brightness. Warm white LED. USB powered. Perfect for desk or bedside.',
    condition: 'New', location: 'Brooklyn, NY 11215', isNegotiable: false, postedDate: '1 week ago',
  },
  {
    id: 'p6', title: 'Sony XM4 Headphones', price: 195, originalPrice: 280, image: 'https://picsum.photos/seed/headphones/400/400',
    category: 'electronics', distance: '4.5 miles', seller: sellers[0],
    description: 'Sony WH-1000XM4 wireless noise-canceling headphones. Incredible sound quality. Includes original case and cables.',
    condition: 'Excellent', location: 'Manhattan, NY 10016', isNegotiable: true, postedDate: '4 days ago',
  },
  {
    id: 'p7', title: 'Vintage Leather Bag', price: 85, image: 'https://picsum.photos/seed/bag/400/400',
    category: 'fashion', distance: '1.2 miles', seller: sellers[1],
    description: 'Genuine leather messenger bag with vintage patina. Multiple compartments, adjustable strap. Perfect for daily use or travel.',
    condition: 'Good', location: 'SoHo, NY 10012', isNegotiable: true, postedDate: '6 days ago',
  },
  {
    id: 'p8', title: 'Herman Miller Sayl Chair', price: 185, image: 'https://picsum.photos/seed/chair/400/400',
    category: 'furniture', distance: '0.5 miles', seller: sellers[3],
    description: 'Lightly used Herman Miller Sayl chair. Fully functional with minor cosmetic wear on the left armrest. Adjustable height and seat depth.',
    condition: 'Good', location: 'Williamsburg, NY 11211', isNegotiable: true, postedDate: '2 days ago',
  },
  {
    id: 'p9', title: 'Vintage Film Camera', price: 150, image: 'https://picsum.photos/seed/camera/400/400',
    category: 'electronics', distance: '1.8 miles', seller: sellers[1],
    description: 'Vintage Canon AE-1 film camera. Fully functional, recently serviced. Comes with 50mm f/1.8 lens. Great for photography enthusiasts.',
    condition: 'Good', location: 'East Village, NY 10003', isNegotiable: true, postedDate: '3 days ago',
  },
  {
    id: 'p10', title: 'Mechanical Keyboard', price: 120, image: 'https://picsum.photos/seed/keyboard/400/400',
    category: 'electronics', distance: '2.5 miles', seller: sellers[4],
    description: 'Custom mechanical keyboard with Cherry MX Brown switches. RGB backlighting, USB-C connection. Includes keycap puller.',
    condition: 'Like New', location: 'Midtown, NY 10018', isNegotiable: true, postedDate: '1 day ago',
  },
  {
    id: 'p11', title: 'Handmade Ceramic Mug', price: 28, image: 'https://picsum.photos/seed/mug/400/400',
    category: 'home', distance: '0.9 miles', seller: sellers[3],
    description: 'Handcrafted ceramic mug with unique glaze pattern. Holds 12oz. Dishwasher and microwave safe.',
    condition: 'New', location: 'Greenpoint, NY 11222', isNegotiable: false, postedDate: '5 days ago',
  },
  {
    id: 'p12', title: 'Running Shoes Nike', price: 75, image: 'https://picsum.photos/seed/shoes/400/400',
    category: 'sports', distance: '3.3 miles', seller: sellers[2],
    description: 'Nike Air Zoom Pegasus running shoes, size 10. Worn only a few times. Very comfortable with excellent cushioning.',
    condition: 'Like New', location: 'Brooklyn, NY 11201', isNegotiable: true, postedDate: '2 days ago',
  },
];

export const sampleConversations: Conversation[] = [
  {
    id: 'c1', productId: 'p9', productTitle: 'Vintage Film Camera', productImage: 'https://picsum.photos/seed/camera/400/400',
    productPrice: 150, sellerId: 's2', sellerName: 'Sarah Jenkins', sellerAvatar: '',
    lastMessage: 'Would you be willing to do $135?', lastMessageTime: '2m ago', unreadCount: 2, status: 'negotiating',
    messages: [
      { id: 'm1', text: 'Hi! I saw your listing. Is the camera still available for pickup today?', senderId: 'me', timestamp: '10:24 AM', type: 'text' },
      { id: 'm2', text: 'Yes, it is! I\'m in the downtown area.', senderId: 's2', timestamp: '10:26 AM', type: 'text' },
      { id: 'm3', text: 'Awesome. Would you be willing to do $135? I can come by in an hour.', senderId: 'me', timestamp: '10:28 AM', type: 'text' },
    ],
  },
  {
    id: 'c2', productId: 'p3', productTitle: 'Vintage Denim Jacket', productImage: 'https://picsum.photos/seed/jacket/400/400',
    productPrice: 45, sellerId: 's3', sellerName: 'Alex Johnson', sellerAvatar: '',
    lastMessage: 'Deal! See you at 3pm', lastMessageTime: '1h ago', unreadCount: 0, status: 'agreed', negotiatedPrice: 40,
    messages: [
      { id: 'm4', text: 'Love the jacket! Would you take $40?', senderId: 'me', timestamp: '9:00 AM', type: 'text' },
      { id: 'm5', text: 'Deal! See you at 3pm', senderId: 's3', timestamp: '9:05 AM', type: 'text' },
    ],
  },
  {
    id: 'c3', productId: 'p6', productTitle: 'Sony XM4 Headphones', productImage: 'https://picsum.photos/seed/headphones/400/400',
    productPrice: 195, sellerId: 's1', sellerName: 'Marcus Thompson', sellerAvatar: '',
    lastMessage: 'Still interested?', lastMessageTime: '3h ago', unreadCount: 1, status: 'active',
    messages: [
      { id: 'm6', text: 'Are the headphones still available?', senderId: 'me', timestamp: 'Yesterday', type: 'text' },
      { id: 'm7', text: 'Yes they are! Want to meet up?', senderId: 's1', timestamp: 'Yesterday', type: 'text' },
      { id: 'm8', text: 'Still interested?', senderId: 's1', timestamp: '3h ago', type: 'text' },
    ],
  },
];

export const sampleOrders: Order[] = [
  {
    id: 'o1', productId: 'p9', productTitle: 'Vintage Film Camera', productImage: 'https://picsum.photos/seed/camera/400/400',
    buyerName: 'Sarah Jenkins', buyerAvatar: '', price: 135, status: 'to_confirm', orderDate: 'Oct 24',
  },
  {
    id: 'o2', productId: 'p10', productTitle: 'Mechanical Keyboard', productImage: 'https://picsum.photos/seed/keyboard/400/400',
    buyerName: 'Marcus Chan', buyerAvatar: '', price: 120, status: 'shipped', orderDate: 'Oct 22',
  },
  {
    id: 'o3', productId: 'p11', productTitle: 'Handmade Ceramic Mug', productImage: 'https://picsum.photos/seed/mug/400/400',
    buyerName: 'Liam Wilson', buyerAvatar: '', price: 28, status: 'delivered', orderDate: 'Oct 20',
  },
];
