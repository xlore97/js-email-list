const emailsList = document.getElementById('emails-list');
const button = document.getElementById('load-emails');

const mails = [];

button.addEventListener('click', () => {
    emailsList.innerHTML = "";
    mails.length = 0;
    emailsList.classList.add('d-none');

    for (let i = 0; i < 10; i++) {
        axios.get('https://flynn.boolean.careers/exercises/api/random/mail').then((resp) => {
            const email = resp.data.response;
            mails.push(email);
            emailsList.innerHTML += `<li class="list-group-item">${email}</li>`;
            if (mails.length === 10) {
                emailsList.classList.remove('d-none');
            }
        });
    }
});
