 const links = document.getElementsByName("menuItem");

  
  links.forEach((link) => {
    link.addEventListener("mouseover", function () {
      this.style.color = "black";
      this.style.fontSize = "24px";
    });

    
    link.addEventListener("mouseout", function () {
      this.style.color = "";
      this.style.fontSize = "14px";
    });
  });

async function loadRooms() {
            try {
                
                const response = await fetch('http://localhost:3000/api/rooms');
                if (!response.ok) {
                    throw new Error('Failed to fetch rooms');
                }
                
                const rooms = await response.json();
                const selectElement = document.getElementById('typesOfRooms');
                
                
                selectElement.innerHTML = '<option value="">-- Choose a room --</option>';
                
                
                rooms.forEach(room => {
                    const option = document.createElement('option');
                    option.value = room.id; 
                    option.textContent = `${room.name}`; 
                    selectElement.appendChild(option);
                });

            } catch (error) {
                console.error('Error loading rooms:', error);
                document.getElementById('roomSelect').innerHTML = '<option value="">Error loading rooms</option>';
            }
        }

loadRooms();



document.getElementById('roomBookingForm').addEventListener('submit', async (event) => {
            event.preventDefault(); 

            const statusEl = document.getElementById('statusMessage');
            statusEl.textContent = 'Submitting booking...';

            const dateInput = document.getElementById('date').value; 
            const startTimeInput = document.getElementById('startTime').value; 
            const endTimeInput = document.getElementById('endTime').value; 

            const bookingData = {
                roomId: document.getElementById('typesOfRooms').value,
                name: document.getElementById('name').value,
                startTime: new Date(`${dateInput}T${startTimeInput}:00`).toISOString(),
                endTime: new Date(`${dateInput}T${endTimeInput}:00`).toISOString()
            };
            console.log(bookingData);
            try {
                const response = await fetch(`http://localhost:3000/api/bookings`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(bookingData)
                });


                const result = await response.json();

                console.log(result);

                if (response.ok) {
                    statusEl.style.color = 'green';
                    statusEl.textContent = `Success! Booking confirmed (ID: ${result.id}).`;
                    document.getElementById('roomBookingForm').reset(); // Clear the form
                } else {
                      statusEl.textContent = '';

                    if(result.error.startsWith('Invalid time')) {
                          const dateInputEl = document.getElementById('date');
                        dateInputEl.setCustomValidity(result.error);
                        dateInputEl.reportValidity();
                        setTimeout(() => {
                            dateInputEl.setCustomValidity('');
                        }, 3000);
                    } else if (result.error.startsWith('Room')) {
                        const typesOfRooms = document.getElementById('typesOfRooms');
                        typesOfRooms.setCustomValidity(result.error);
                        typesOfRooms.reportValidity();
                        setTimeout(() => {
                            typesOfRooms.setCustomValidity('');
                        }, 3000);
                    }
                    else {
                      statusEl.style.color = 'red';
                      statusEl.textContent = `Error: ${result.error}`;
                    }
                    
                }
            } catch (error) {
                statusEl.style.color = 'red';
                statusEl.textContent = 'Network error: Could not reach the server.';
                statusEl.textContent += "\n" + error;

            }
        });
  