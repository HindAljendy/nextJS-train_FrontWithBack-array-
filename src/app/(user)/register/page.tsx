import styles from './register.module.css'
import RegisterForm from './RegisterForm'

const RegisterPage = () => {
    return (
        <section className={`container fix-height ${styles.register_page}`}>
            <div className={styles.content_register}>
                <h1>Create New Account</h1>
                <RegisterForm/>
            </div>
        </section>
    )
}

export default RegisterPage