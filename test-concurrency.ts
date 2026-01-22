/* eslint-disable @typescript-eslint/no-floating-promises */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
// test-concurrency.js

// 👇👇👇 ¡PEGA AQUÍ EL ID QUE COPIASTE EN EL PASO 2! 👇👇👇
const EVENT_ID = 'adf32734-6873-4725-80c5-b1281634054f';
const URL = `http://localhost:3000/events/${EVENT_ID}/book`;

const bookTicket = async (userId) => {
  try {
    // Usamos fetch nativo (disponible en Node 18+)
    const res = await fetch(URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId }),
    });

    // Intentamos leer la respuesta
    const text = await res.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }

    if (res.status === 201 || res.status === 200) {
      console.log(
        `✅ Usuario ${userId}: ¡ÉXITO! Compra realizada. BookingID: ${data.bookingId}`,
      );
    } else {
      console.log(
        `❌ Usuario ${userId}: Falló. Status: ${res.status}. Msg: ${data.message}`,
      );
    }
  } catch (e) {
    console.log(`💀 Usuario ${userId}: Error de red o servidor caído.`);
  }
};

// 🔥 EL ATAQUE: 5 Peticiones simultáneas
console.log(`--- 🚀 Iniciando Ataque Flash Sale al evento ${EVENT_ID} ---`);

Promise.all([
  bookTicket('User_RAPIDO_1'),
  bookTicket('User_RAPIDO_2'),
  bookTicket('User_RAPIDO_3'),
  bookTicket('User_RAPIDO_4'),
  bookTicket('User_RAPIDO_5'),
]).then(() => {
  console.log('\n--- 🏁 Ataque Finalizado. Revisa los resultados arriba. ---');
});
