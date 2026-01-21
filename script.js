
const doctorSelect = document.getElementById("doctor");
if (doctorSelect) {
  doctors.forEach(doc => {
    let option = document.createElement("option");
    option.value = doc.name;
    option.textContent = doc.name + " - " + doc.specialization;
    doctorSelect.appendChild(option);
  });
}


const form = document.getElementById("appointmentForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const appointment = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      doctor: document.getElementById("doctor").value,
      date: document.getElementById("date").value,
      time: document.getElementById("time").value,
      reason: document.getElementById("reason").value,
    };

    let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
    appointments.push(appointment);
    localStorage.setItem("appointments", JSON.stringify(appointments));

    document.getElementById("msg").textContent = "Appointment booked successfully!";
    form.reset();
  });
}


const appointmentsTable = document.getElementById("appointmentsTable");
if (appointmentsTable) {
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  appointments.forEach(app => {
    let row = appointmentsTable.insertRow();
    row.insertCell(0).textContent = app.name;
    row.insertCell(1).textContent = app.email;
    row.insertCell(2).textContent = app.phone;
    row.insertCell(3).textContent = app.doctor;
    row.insertCell(4).textContent = app.date;
    row.insertCell(5).textContent = app.time;
    row.insertCell(6).textContent = app.reason;
  });
}
