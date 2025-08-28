
const phoneRegex = /^\+996 \d{3} \d{3} \d{3}$/;


const phone = prompt("Введите телефон в формате +996 ### ### ###");


if (phoneRegex.test(phone.trim())) {
  alert("Телефон верный ✅");
} else {
  alert("Неверный формат телефона ❌");
}
