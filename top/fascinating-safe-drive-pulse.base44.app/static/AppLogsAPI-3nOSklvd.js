import {n as e} from "./axiosClient-DswW2LTv.js";
import {n as t} from "./base-C8p9FCR2.js";
var n = new class extends t {
    getBaseURL() {
        return `/app-logs`
    }
    logUserInApp(e, t) {
        return this.axios.post(`/${e}/log-user-in-app/${t}`)
    }
    getStats(e, t={}) {
        return e === `all` ? this.axios.get(`/platform-admin/platform-stats`, {
            params: t
        }) : this.axios.get(`/${e}/stats`, {
            params: t
        })
    }
    getUserStats(e) {
        return this.axios.get(`/user-stats/${e}`)
    }
    getTrendingApps() {
        return e(`/apps/public`).get(`/trending`)
    }
}
;
export {n as t};
