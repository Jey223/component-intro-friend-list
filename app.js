const app = Vue.createApp({
    data(){
        return{
            friends: [
                {
                    id:'solar',
                    name:'Olusegun Shola',
                    phone: '01234 5678 991',
                    email: 'solar@localhost.com'
                },
                {
                    id:'julie',
                    name:'Julie Udoh',
                    phone: '09876 543 221',
                    email: 'julie@localhost.com'
                }
            ]
        }
    },
    
});

app.component('friend-contact', {
    template: `
        <li>
          <h2>{{friend.name}}</h2>
          <button @click="toggleDetails()">{{toggleFriendDetails ? 'Hide' : 'Show'}} Details</button>
          <ul v-if="toggleFriendDetails">
            <li><strong>Phone:</strong> {{friend.phone}}</li>
            <li><strong>Email:</strong> {{friend.email}}</li>
          </ul>
        </li>
    `,
    data(){
        return{
            toggleFriendDetails: false,
            friend: {
                id:'solar',
                    name:'Olusegun Shola',
                    phone: '01234 5678 991',
                    email: 'solar@localhost.com',
            },
        }
    },
    methods: {
        toggleDetails() {
            this.toggleFriendDetails = !this.toggleFriendDetails
        }
    }
});

app.mount('#app')