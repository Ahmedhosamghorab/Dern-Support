import Echo from 'laravel-echo';
import Cookies from 'js-cookie';  // ✅ Import this at the top

import Pusher from 'pusher-js';
import axios from "axios";  
   window.Pusher = Pusher;
    const token = Cookies.get("access_token")
   const  echo = new Echo({
        broadcaster: 'reverb',
        key: "gk6vysrfmfsvtwb9yani",
        authorizer: channel => {
            return {
                authorize: (socketId, callback) => {
                    axios.post('http://127.0.0.1:8000/api/broadcasting/auth', {
                        socket_id: socketId,
                        channel_name: channel.name
                    },{ headers: { Authorization: `Bearer ${token}` } })
                    .then(response => {
                        callback(false, response.data);
                    })
                    .catch(error => {
                        callback(true, error);
                    });
                }
            };
        },
        wsHost: "localhost",
        wsPort: 8080,
        wssPort: 8080,
        forceTLS: false,
        enabledTransports: ['ws', 'wss'],
    });

export default echo