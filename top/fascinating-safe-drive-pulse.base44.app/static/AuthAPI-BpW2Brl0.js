import {t as e} from "./backend-CKnTvK2Z.js";
import {O as t} from "./vendor-data-CpeAru8i.js";
import {t as n} from "./base-C8p9FCR2.js";
var r = new class extends n {
    getBaseURL() {
        return `/auth`
    }
    getCurrentUser() {
        return this.axios.get(`/me`)
    }
    regenerateApiKey() {
        return this.axios.post(`/regenerate_api_key`)
    }
    regenerateBackofficeApiKey() {
        return this.axios.post(`/regenerate_backoffice_api_key`)
    }
    updateUser(e, t) {
        return this.axios.post(`/${e}/update-user`, {
            ...t
        })
    }
    listUsers(e) {
        return this.axios.get(`/list-users`, {
            params: e
        })
    }
    searchUsers(e, t=100) {
        return this.axios.get(`/search-users`, {
            params: {
                search: e,
                limit: t
            }
        })
    }
    async checkDomainSSO(n) {
        return (await t.get(`${e()}/workspace/public/sso/check-email-or-domain`, {
            params: {
                email_or_domain: n
            }
        })).data
    }
    login(e, t, n=null) {
        let r = {
            email: e,
            password: t
        };
        return n && (r.turnstile_token = n),
        this.axios.post(`/login`, r)
    }
    register(e, t, n=null, r=null, i=null, a=null) {
        let o = {
            email: e,
            password: t
        };
        return n && (o.turnstile_token = n),
        r && (o.referral_code = r),
        i && (o.marketing_client_id = i),
        a && (o.marketing_page_category = a),
        this.axios.post(`/register`, o)
    }
    verifyOtp(e, t) {
        return this.axios.post(`/verify-otp`, {
            email: e,
            otp_code: t
        })
    }
    resendOtp(e) {
        return this.axios.post(`/resend-otp`, {
            email: e
        })
    }
    resetPasswordRequest(e, t=null) {
        let n = {
            email: e
        };
        return t && (n.turnstile_token = t),
        this.axios.post(`/reset-password-request`, n)
    }
    resetPassword(e, t, n=null) {
        let r = {
            reset_token: e,
            new_password: t
        };
        return n && (r.turnstile_token = n),
        this.axios.post(`/reset-password`, r)
    }
    changePassword(e, t, n) {
        return this.axios.post(`/change-password`, {
            user_id: e,
            current_password: t,
            new_password: n
        })
    }
    logout() {
        return this.axios.post(`/logout`)
    }
    getUserFeatureFlags(e) {
        return this.axios.get(`/${e}/feature-flags`)
    }
}
;
export {r as t};
