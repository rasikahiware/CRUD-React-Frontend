  export interface Employee {
  id: number;
  name: string;
  age: number;
  gender: string;
  address: string;
  mobileNumber: string;
  uanNumber?: string;
  bankDetails: string;
  isActive: boolean; // ✅ NEW
}