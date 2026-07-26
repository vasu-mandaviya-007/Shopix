// Single source of truth for state/city dropdowns.
// Previously this list was copy-pasted in both MyAddresses.jsx and
// Checkout.jsx and had drifted out of sync (e.g. "Bengaluru" duplicated
// under Tamil Nadu, Rajasthan city order different, Barmer missing in one
// copy). Import this everywhere instead of redefining it.

export const states = [
    {
        id: 101,
        name: "Karnataka",
        cities: [
            "Bagalkot", "Ballari", "Bengaluru", "Bidar", "Chikkamagaluru", "Davangere", "Dharwad", "Hassan",
            "Hubballi", "Kalaburagi", "Karwar", "Kolar", "Mandya", "Mangaluru", "Raichur", "Ramanagara",
            "Shivamogga", "Tumakuru", "Udupi", "Vijayapura"
        ]
    },
    {
        id: 102,
        name: "Gujarat",
        cities: [
            "Ahmedabad", "Anand", "Bharuch", "Bhavnagar", "Bhuj", "Botad", "Dahod", "Gandhinagar", "Godhra",
            "Jamnagar", "Junagadh", "Morbi", "Mehsana", "Nadiad", "Navsari", "Palanpur", "Porbandar", "Rajkot",
            "Surat", "Surendranagar", "Vadodara", "Vapi"
        ]
    },
    {
        id: 103,
        name: "Tamil Nadu",
        cities: [
            "Ariyalur", "Chennai", "Coimbatore", "Dindigul", "Erode", "Hosur", "Karur", "Kanchipuram", "Madurai",
            "Namakkal", "Nagapattinam", "Perambalur", "Ramanathapuram", "Salem", "Sivakasi", "Tiruchirappalli",
            "Tirunelveli", "Thoothukudi", "Tiruppur", "Vellore", "Virudhunagar", "Udhagamandalam", "Krishnagiri"
        ]
    },
    {
        id: 104,
        name: "Maharashtra",
        cities: [
            "Akola", "Amravati", "Aurangabad", "Beed", "Chandrapur", "Dhule", "Gondia", "Jalgaon", "Kolhapur",
            "Latur", "Nagpur", "Nanded", "Nashik", "Osmanabad", "Parbhani", "Pune", "Raigad", "Ratnagiri",
            "Satara", "Solapur", "Thane", "Wardha", "Yavatmal"
        ]
    },
    {
        id: 105,
        name: "West Bengal",
        cities: [
            "Alipurduar", "Asansol", "Baharampur", "Balurghat", "Bardhaman", "Barasat", "Basirhat", "Chandannagar",
            "Dankuni", "Durgapur", "Habra", "Howrah", "Jalpaiguri", "Krishnanagar", "Malda", "Medinipur",
            "Raiganj", "Siliguri"
        ]
    },
    {
        id: 106,
        name: "Rajasthan",
        cities: [
            "Ajmer", "Alwar", "Barmer", "Bikaner", "Bhilwara", "Chittorgarh", "Dholpur", "Jaisalmer", "Jhunjhunu",
            "Jhalawar", "Jodhpur", "Kota", "Nagaur", "Pali", "Rajsamand", "Sawai Madhopur", "Sikar", "Tonk",
            "Udaipur"
        ]
    }
]

export default states;