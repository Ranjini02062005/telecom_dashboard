// ─────────────────────────────────────────────
//  seed.js — Run this to add 30 sample orders
//  Location: telecom-server/seed.js
//  Command:  node seed.js
// ─────────────────────────────────────────────

require('dotenv').config();
const mongoose = require('mongoose');
const Order    = require('./models/Order');

const ORDERS = [
  { firstName:'Arjun',     lastName:'Sharma',        email:'arjun.sharma@gmail.com',      phone:'9876543210', streetAddress:'12 MG Road',           city:'Bangalore',  state:'Karnataka',     postalCode:'560001', country:'United States', product:'Fiber Internet 1 Gbps',         quantity:1, unitPrice:299, status:'Completed',   createdBy:'Mr. Michael Harris' },
  { firstName:'Priya',     lastName:'Nair',          email:'priya.nair@outlook.com',       phone:'9845001234', streetAddress:'45 Anna Salai',         city:'Chennai',    state:'Tamil Nadu',    postalCode:'600002', country:'Singapore',     product:'5G Unlimited Mobile Plan',      quantity:2, unitPrice:149, status:'Pending',     createdBy:'Ms. Olivia Carter' },
  { firstName:'Rahul',     lastName:'Verma',         email:'rahul.v@company.in',           phone:'9912345678', streetAddress:'8 Connaught Place',     city:'New Delhi',  state:'Delhi',         postalCode:'110001', country:'United States', product:'Business Internet 500 Mbps',    quantity:3, unitPrice:499, status:'In progress', createdBy:'Mr. Ryan Cooper' },
  { firstName:'Sneha',     lastName:'Iyer',          email:'sneha.iyer@hotmail.com',       phone:'9823456789', streetAddress:'22 FC Road',            city:'Pune',       state:'Maharashtra',   postalCode:'411001', country:'Canada',        product:'VoIP Corporate Package',        quantity:1, unitPrice:799, status:'Completed',   createdBy:'Mr. Lucas Martin' },
  { firstName:'Vikram',    lastName:'Singh',         email:'vikram.singh@techcorp.com',    phone:'9734567890', streetAddress:'3 Park Street',         city:'Kolkata',    state:'West Bengal',   postalCode:'700016', country:'Australia',     product:'Fiber Internet 300 Mbps',       quantity:1, unitPrice:99,  status:'Pending',     createdBy:'Mr. Michael Harris' },
  { firstName:'Anjali',    lastName:'Mehta',         email:'anjali.mehta@gmail.com',       phone:'9856789012', streetAddress:'67 SG Highway',         city:'Ahmedabad',  state:'Gujarat',       postalCode:'380009', country:'Singapore',     product:'Fiber Internet 1 Gbps',         quantity:2, unitPrice:299, status:'Completed',   createdBy:'Ms. Olivia Carter' },
  { firstName:'Rohan',     lastName:'Das',           email:'rohan.das@startup.io',         phone:'9967890123', streetAddress:'10 Jubilee Hills',      city:'Hyderabad',  state:'Telangana',     postalCode:'500033', country:'Hong Kong',     product:'Business Internet 500 Mbps',    quantity:5, unitPrice:499, status:'In progress', createdBy:'Mr. Ryan Cooper' },
  { firstName:'Deepa',     lastName:'Pillai',        email:'deepa.pillai@kochi.net',       phone:'9745678901', streetAddress:'5 Marine Drive',        city:'Kochi',      state:'Kerala',        postalCode:'682001', country:'United States', product:'5G Unlimited Mobile Plan',      quantity:4, unitPrice:149, status:'Completed',   createdBy:'Mr. Lucas Martin' },
  { firstName:'Karthik',   lastName:'Reddy',         email:'karthik.r@enterprise.co',      phone:'9890123456', streetAddress:'14 Residency Road',     city:'Bangalore',  state:'Karnataka',     postalCode:'560025', country:'Canada',        product:'VoIP Corporate Package',        quantity:2, unitPrice:799, status:'Pending',     createdBy:'Mr. Michael Harris' },
  { firstName:'Meera',     lastName:'Krishnan',      email:'meera.k@infosys.com',          phone:'9823001122', streetAddress:'27 Nungambakkam',       city:'Chennai',    state:'Tamil Nadu',    postalCode:'600034', country:'Australia',     product:'Fiber Internet 300 Mbps',       quantity:1, unitPrice:99,  status:'Completed',   createdBy:'Ms. Olivia Carter' },
  { firstName:'Suresh',    lastName:'Patel',         email:'suresh.patel@bizmail.com',     phone:'9712345670', streetAddress:'9 CG Road',             city:'Ahmedabad',  state:'Gujarat',       postalCode:'380006', country:'Hong Kong',     product:'Business Internet 500 Mbps',    quantity:1, unitPrice:499, status:'In progress', createdBy:'Mr. Ryan Cooper' },
  { firstName:'Lavanya',   lastName:'Subramanian',   email:'lavanya.s@tcs.com',            phone:'9934567891', streetAddress:'33 IT Corridor',        city:'Chennai',    state:'Tamil Nadu',    postalCode:'600096', country:'Singapore',     product:'Fiber Internet 1 Gbps',         quantity:3, unitPrice:299, status:'Completed',   createdBy:'Mr. Lucas Martin' },
  { firstName:'Nikhil',    lastName:'Joshi',         email:'nikhil.joshi@wipro.com',       phone:'9845670012', streetAddress:'18 Koregaon Park',      city:'Pune',       state:'Maharashtra',   postalCode:'411001', country:'United States', product:'5G Unlimited Mobile Plan',      quantity:6, unitPrice:149, status:'Pending',     createdBy:'Mr. Michael Harris' },
  { firstName:'Pooja',     lastName:'Agarwal',       email:'pooja.agarwal@hcl.com',        phone:'9756781234', streetAddress:'5 Cyber City',          city:'Gurugram',   state:'Haryana',       postalCode:'122001', country:'Canada',        product:'VoIP Corporate Package',        quantity:1, unitPrice:799, status:'Completed',   createdBy:'Ms. Olivia Carter' },
  { firstName:'Aditya',    lastName:'Kumar',         email:'aditya.k@amazon.in',           phone:'9867890234', streetAddress:'77 Whitefield',         city:'Bangalore',  state:'Karnataka',     postalCode:'560066', country:'Australia',     product:'Business Internet 500 Mbps',    quantity:2, unitPrice:499, status:'In progress', createdBy:'Mr. Ryan Cooper' },
  { firstName:'Kavitha',   lastName:'Ramesh',        email:'kavitha.ramesh@zoho.com',      phone:'9923456781', streetAddress:'12 Velachery',          city:'Chennai',    state:'Tamil Nadu',    postalCode:'600042', country:'Hong Kong',     product:'Fiber Internet 300 Mbps',       quantity:2, unitPrice:99,  status:'Completed',   createdBy:'Mr. Lucas Martin' },
  { firstName:'Sanjay',    lastName:'Bose',          email:'sanjay.bose@flipkart.com',     phone:'9734561234', streetAddress:'3 Electronic City',     city:'Bangalore',  state:'Karnataka',     postalCode:'560100', country:'Singapore',     product:'5G Unlimited Mobile Plan',      quantity:3, unitPrice:149, status:'Pending',     createdBy:'Mr. Michael Harris' },
  { firstName:'Ritu',      lastName:'Gupta',         email:'ritu.g@microsoft.com',         phone:'9812300456', streetAddress:'44 DLF Phase 2',        city:'Gurugram',   state:'Haryana',       postalCode:'122002', country:'United States', product:'VoIP Corporate Package',        quantity:4, unitPrice:799, status:'Completed',   createdBy:'Ms. Olivia Carter' },
  { firstName:'Harish',    lastName:'Nambiar',       email:'harish.n@oracle.com',          phone:'9945671234', streetAddress:'6 Infopark',            city:'Kochi',      state:'Kerala',        postalCode:'682030', country:'Canada',        product:'Fiber Internet 1 Gbps',         quantity:1, unitPrice:299, status:'In progress', createdBy:'Mr. Ryan Cooper' },
  { firstName:'Swathi',    lastName:'Anand',         email:'swathi.anand@ibm.com',         phone:'9756341298', streetAddress:'88 Adyar',              city:'Chennai',    state:'Tamil Nadu',    postalCode:'600020', country:'Australia',     product:'Business Internet 500 Mbps',    quantity:1, unitPrice:499, status:'Completed',   createdBy:'Mr. Lucas Martin' },
  { firstName:'Manohar',   lastName:'Rao',           email:'manohar.rao@google.com',       phone:'9867341209', streetAddress:'15 Gachibowli',         city:'Hyderabad',  state:'Telangana',     postalCode:'500032', country:'Hong Kong',     product:'Fiber Internet 300 Mbps',       quantity:1, unitPrice:99,  status:'Pending',     createdBy:'Mr. Michael Harris' },
  { firstName:'Divya',     lastName:'Menon',         email:'divya.menon@accenture.com',    phone:'9823451267', streetAddress:'20 Brigade Road',       city:'Bangalore',  state:'Karnataka',     postalCode:'560025', country:'Singapore',     product:'5G Unlimited Mobile Plan',      quantity:5, unitPrice:149, status:'Completed',   createdBy:'Ms. Olivia Carter' },
  { firstName:'Tarun',     lastName:'Chandra',       email:'tarun.c@deloitte.com',         phone:'9712003456', streetAddress:'9 Sector 18',           city:'Noida',      state:'Uttar Pradesh', postalCode:'201301', country:'United States', product:'VoIP Corporate Package',        quantity:3, unitPrice:799, status:'In progress', createdBy:'Mr. Ryan Cooper' },
  { firstName:'Lakshmi',   lastName:'Venkat',        email:'lakshmi.v@techmahindra.com',   phone:'9934001267', streetAddress:'7 Hitech City',         city:'Hyderabad',  state:'Telangana',     postalCode:'500081', country:'Canada',        product:'Business Internet 500 Mbps',    quantity:2, unitPrice:499, status:'Completed',   createdBy:'Mr. Lucas Martin' },
  { firstName:'Sunil',     lastName:'Bajaj',         email:'sunil.bajaj@capgemini.com',    phone:'9845671230', streetAddress:'31 Salt Lake',          city:'Kolkata',    state:'West Bengal',   postalCode:'700091', country:'Australia',     product:'Fiber Internet 1 Gbps',         quantity:2, unitPrice:299, status:'Pending',     createdBy:'Mr. Michael Harris' },
  { firstName:'Nandini',   lastName:'Suresh',        email:'nandini.s@cognizant.com',      phone:'9756234567', streetAddress:'55 OMR',                city:'Chennai',    state:'Tamil Nadu',    postalCode:'600119', country:'Hong Kong',     product:'5G Unlimited Mobile Plan',      quantity:2, unitPrice:149, status:'Completed',   createdBy:'Ms. Olivia Carter' },
  { firstName:'Prashanth', lastName:'Hegde',         email:'prashanth.h@infosys.com',      phone:'9867001234', streetAddress:'6 Sarjapur Road',       city:'Bangalore',  state:'Karnataka',     postalCode:'560035', country:'Singapore',     product:'VoIP Corporate Package',        quantity:2, unitPrice:799, status:'In progress', createdBy:'Mr. Ryan Cooper' },
  { firstName:'Archana',   lastName:'Kulkarni',      email:'archana.k@pwc.com',            phone:'9912567801', streetAddress:'18 Baner Road',         city:'Pune',       state:'Maharashtra',   postalCode:'411045', country:'United States', product:'Fiber Internet 300 Mbps',       quantity:3, unitPrice:99,  status:'Completed',   createdBy:'Mr. Lucas Martin' },
  { firstName:'Gautam',    lastName:'Shah',          email:'gautam.shah@kpmg.com',         phone:'9734560012', streetAddress:'12 Bandra West',        city:'Mumbai',     state:'Maharashtra',   postalCode:'400050', country:'Canada',        product:'Business Internet 500 Mbps',    quantity:4, unitPrice:499, status:'Pending',     createdBy:'Mr. Michael Harris' },
  { firstName:'Yamini',    lastName:'Krishnaswamy',  email:'yamini.k@ey.com',              phone:'9845670099', streetAddress:'3 Boat Club Road',      city:'Chennai',    state:'Tamil Nadu',    postalCode:'600028', country:'Australia',     product:'Fiber Internet 1 Gbps',         quantity:1, unitPrice:299, status:'Completed',   createdBy:'Ms. Olivia Carter' },
];

async function seed() {
  try {
    console.log('\n  Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('  MongoDB connected!\n');

    // Check if orders already exist
    const existingCount = await Order.countDocuments();
    if (existingCount > 0) {
      console.log(`  ⚠️  ${existingCount} orders already exist. Skipping seed to preserve data.\n`);
      await mongoose.disconnect();
      console.log('  MongoDB disconnected.\n');
      process.exit(0);
    }

    console.log('  No existing orders found. Inserting sample data...\n');

    // Insert all 30 orders
    let count = 0;
    for (const data of ORDERS) {
      data.totalAmount = data.quantity * data.unitPrice;
      const order = new Order(data);
      await order.save();
      count++;
      console.log(`  ✓ [${String(count).padStart(2,'0')}] ${data.firstName} ${data.lastName.padEnd(15)} | ${data.product.padEnd(30)} | $${data.totalAmount}`);
    }

    console.log(`\n  All ${count} orders inserted into MongoDB!`);
    console.log('  Refresh your app at localhost:3000 to see them.\n');

  } catch (err) {
    console.error('  Seed error:', err.message);
  } finally {
    await mongoose.disconnect();
    console.log('  MongoDB disconnected. Done!\n');
    process.exit(0);
  }
}

seed();