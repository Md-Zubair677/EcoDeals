// Location data and functions

const locationData = {
    US: {
        name: "United States",
        states: {
            CA: { name: "California", cities: ["Los Angeles", "San Francisco", "San Diego", "Sacramento"] },
            NY: { name: "New York", cities: ["New York City", "Buffalo", "Albany", "Rochester"] },
            TX: { name: "Texas", cities: ["Houston", "Dallas", "Austin", "San Antonio"] },
            FL: { name: "Florida", cities: ["Miami", "Orlando", "Tampa", "Jacksonville"] }
        }
    },
    CA: {
        name: "Canada", 
        states: {
            ON: { name: "Ontario", cities: ["Toronto", "Ottawa", "Hamilton", "London"] },
            BC: { name: "British Columbia", cities: ["Vancouver", "Victoria", "Surrey", "Burnaby"] },
            QC: { name: "Quebec", cities: ["Montreal", "Quebec City", "Laval", "Gatineau"] }
        }
    },
    UK: {
        name: "United Kingdom",
        states: {
            EN: { name: "England", cities: ["London", "Manchester", "Birmingham", "Liverpool"] },
            SC: { name: "Scotland", cities: ["Edinburgh", "Glasgow", "Aberdeen", "Dundee"] },
            WA: { name: "Wales", cities: ["Cardiff", "Swansea", "Newport", "Wrexham"] }
        }
    },
    IN: {
        name: "India",
        states: {
            MH: { name: "Maharashtra", cities: ["Mumbai", "Pune", "Nagpur", "Nashik"] },
            DL: { name: "Delhi", cities: ["New Delhi", "Delhi", "Gurgaon", "Noida"] },
            KA: { name: "Karnataka", cities: ["Bangalore", "Mysore", "Hubli", "Mangalore"] },
            TN: { name: "Tamil Nadu", cities: ["Chennai", "Coimbatore", "Madurai", "Salem"] }
        }
    },
    AU: {
        name: "Australia",
        states: {
            NSW: { name: "New South Wales", cities: ["Sydney", "Newcastle", "Wollongong", "Wagga Wagga"] },
            VIC: { name: "Victoria", cities: ["Melbourne", "Geelong", "Ballarat", "Bendigo"] },
            QLD: { name: "Queensland", cities: ["Brisbane", "Gold Coast", "Townsville", "Cairns"] }
        }
    }
};

function loadStates() {
    const countrySelect = document.getElementById('dashCountry');
    const stateSelect = document.getElementById('dashState');
    const localitySelect = document.getElementById('dashLocality');
    
    // Clear existing options
    stateSelect.innerHTML = '<option value="">Select State</option>';
    localitySelect.innerHTML = '<option value="">Select City</option>';
    
    const selectedCountry = countrySelect.value;
    
    if (selectedCountry && locationData[selectedCountry]) {
        const states = locationData[selectedCountry].states;
        
        for (const stateCode in states) {
            const option = document.createElement('option');
            option.value = stateCode;
            option.textContent = states[stateCode].name;
            stateSelect.appendChild(option);
        }
    }
}

function loadLocalities() {
    const countrySelect = document.getElementById('dashCountry');
    const stateSelect = document.getElementById('dashState');
    const localitySelect = document.getElementById('dashLocality');
    
    // Clear existing options
    localitySelect.innerHTML = '<option value="">Select City</option>';
    
    const selectedCountry = countrySelect.value;
    const selectedState = stateSelect.value;
    
    if (selectedCountry && selectedState && locationData[selectedCountry] && locationData[selectedCountry].states[selectedState]) {
        const cities = locationData[selectedCountry].states[selectedState].cities;
        
        cities.forEach(city => {
            const option = document.createElement('option');
            option.value = city;
            option.textContent = city;
            localitySelect.appendChild(option);
        });
    }
}