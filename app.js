const app = Vue.createApp({
    data(){
        return{
            toggleFriendDetails: false,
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
    methods: {
        toggleDetails() {
            this.toggleFriendDetails = !this.toggleFriendDetails
        }
    }
})

app.mount('#app')