const cars = [
  {
    company: "Hyundai",
    model: "Creta",
    price: "₹15,00,000",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d"
  },

  {
    company: "BMW",
    model: "X5",
    price: "₹85,00,000",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7"
  },

  {
    company: "Toyota",
    model: "Fortuner",
    price: "₹45,00,000",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70"
  }
];

const carGrid = document.getElementById("carGrid");

if(carGrid) {

  cars.forEach(car => {

    carGrid.innerHTML += `

      <div class="car-card">

        <img src="${car.image}" alt="car">

        <div class="car-content">

          <h2>${car.company} ${car.model}</h2>

          <p>${car.price}</p>

          <button>View Details</button>

        </div>

      </div>

    `;
  });
}

const signupForm = document.getElementById("signupForm");

if(signupForm) {

  signupForm.addEventListener("submit", function(e) {

    e.preventDefault();

    alert("Account Created Successfully");
  });
}
