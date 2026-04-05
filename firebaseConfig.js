import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// Nếu bạn làm thêm tính năng Auth và Storage, chúng ta sẽ import thêm sau

// CHÚ Ý: Bạn cần thay thế đoạn code trong ngoặc nhọn này 
// bằng config lấy từ Firebase Console của bạn.
const firebaseConfig = {
  apiKey: "AIzaSyBcSWm-T3sPcsuf1pV1gEZRIhEsg17Fuaw",
  authDomain: "shopacc-fcf00.firebaseapp.com",
  projectId: "shopacc-fcf00",
  storageBucket: "shopacc-fcf00.firebasestorage.app",
  messagingSenderId: "318615824890",
  appId: "1:318615824890:web:1d22e78c9bfa8d5a685c43"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);