import styles from './login.module.css'
import LoginForm from './LoginForm'

const LoginPage = () => {
    return (
        <section className={`container fix-height ${styles.login_page}`}>
            <div className={styles.content_login}>
                <h1>Log In</h1>
                <LoginForm />
            </div>
        </section>

    )
}

export default LoginPage