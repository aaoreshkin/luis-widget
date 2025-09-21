export interface User {
  id: string;
  name: string;
  username: string;
  profilePicture: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    coordinates: {
      lat: string;
      lon: string;
    };
  };
  birthdate: string;
  isActive: true;
}
