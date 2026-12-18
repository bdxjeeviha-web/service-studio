/* Self-contained fictional catalogue: no fetch/API needed, works even from file:// */
window.DEMO_SERVICES=[
{service_id:'SERVICE-0001',name:'Home Cleaning',category:'Cleaning',icon:'✧',description:'A refreshing tidy-up for your everyday living spaces.',duration_min:120,price:799,available_slots:['09:00','11:30','14:00','16:30']},
{service_id:'SERVICE-0002',name:'Deep Cleaning',category:'Cleaning',icon:'✦',description:'A detailed clean for kitchens, bathrooms and corners.',duration_min:180,price:1299,available_slots:['09:00','13:00','15:30']},
{service_id:'SERVICE-0003',name:'Sofa & Carpet Care',category:'Cleaning',icon:'▤',description:'Freshen up soft furnishings with a careful clean.',duration_min:90,price:699,available_slots:['10:00','12:30','16:00']},
{service_id:'SERVICE-0004',name:'Wall Painting',category:'Painting',icon:'▧',description:'Give a room a fresh look with neat wall painting.',duration_min:240,price:2499,available_slots:['09:00','13:00']},
{service_id:'SERVICE-0005',name:'Furniture Touch-up',category:'Painting',icon:'▱',description:'A small colour refresh for doors, shelves and furniture.',duration_min:120,price:999,available_slots:['10:00','14:30','16:30']},
{service_id:'SERVICE-0006',name:'Plumbing Fix',category:'Repairs',icon:'⌁',description:'Help with common taps, leaks and fixture issues.',duration_min:60,price:499,available_slots:['09:30','11:00','14:00','17:00']},
{service_id:'SERVICE-0007',name:'Electrical Help',category:'Repairs',icon:'ϟ',description:'Basic household electrical repair assistance.',duration_min:60,price:599,available_slots:['10:00','12:00','15:00']},
{service_id:'SERVICE-0008',name:'AC Service',category:'Repairs',icon:'❄',description:'Routine air-conditioner cleaning and check-up.',duration_min:75,price:899,available_slots:['09:00','11:30','15:30']},
{service_id:'SERVICE-0009',name:'Garden Care',category:'Outdoor',icon:'❀',description:'A little trim, cleanup and care for your green space.',duration_min:90,price:649,available_slots:['07:30','09:30','16:00']},
{service_id:'SERVICE-0010',name:'Pest Control',category:'Home Care',icon:'⌖',description:'A sample home-care visit for common pest concerns.',duration_min:90,price:1099,available_slots:['09:00','12:00','15:00']},
{service_id:'SERVICE-0011',name:'Salon at Home',category:'Personal Care',icon:'✂',description:'A convenient basic grooming appointment at home.',duration_min:60,price:549,available_slots:['10:00','12:30','15:30','17:00']},
{service_id:'SERVICE-0012',name:'Carpentry & Assembly',category:'Repairs',icon:'⌂',description:'Help with simple furniture assembly and minor fixes.',duration_min:90,price:749,available_slots:['09:00','11:00','14:30']}
];
window.loadDemoServices=async()=>DEMO_SERVICES.map(s=>({...s,available_slots:[...s.available_slots]}));
window.formatPrice=n=>'₹'+Number(n).toLocaleString('en-IN');
