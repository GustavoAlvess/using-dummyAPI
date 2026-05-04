import Vitrine from './components/Vitrine'
import styles from "./App.module.css"

function App() {
    return (
        <>
            <div>
                <div className={styles.app} />
                <div className={styles.container} />
                <Vitrine/>
            </div>
        </>
    );
}

export default App
