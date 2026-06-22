import styles from './CardFuncionario.module.css'

function CardFuncionario({ funcionario }) {
  return (
    <article className={styles.card}>
      <img className={styles.foto} src={funcionario.foto} alt={funcionario.nome} />
      <h3 className={styles.nome}>{funcionario.nome}</h3>
      <p className={styles.texto}>{funcionario.cargo}</p>
      <p className={styles.texto}>Admitido em {funcionario.dataAdmissao}</p>
    </article>
  )
}

export default CardFuncionario
