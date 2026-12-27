import Layout from "@/components/layout/Layout";
import LocalizedHead from "@/components/i18n/LocalizedHead";
import Link from "next/link";
import { useRouter } from "next/router";

const NOTICE = "https://x.com/KoinosNetwork/status/2135821880955445400";

// Deliberate, unconditional pause. Query parameters, old anchors and dates
// cannot enable the affected instructions. Reactivation needs manual review.
export default function PausedVortexGuide({ kind }) {
  const es = useRouter().locale === "es";
  const liquidity = kind === "liquidity";
  const title = es
    ? (liquidity ? "Añadir liquidez" : "Obtener KOIN")
    : (liquidity ? "Add liquidity" : "Get KOIN");
  const description = es
    ? "Vortex v1 está pausado. Se han retirado temporalmente las instrucciones de compra, intercambio y liquidez de vKOIN. Consulta el aviso oficial y las opciones independientes."
    : "Vortex v1 is paused. vKOIN purchase, swap and liquidity instructions have been temporarily removed. Read the official notice and independent options.";

  return (
    <Layout headerStyle={1} footerStyle={1} headerCls="navbar-dark inner-page-header" headTitle={`${title} | Koinos`}>
      <LocalizedHead pathname={liquidity ? "/add-liquidity" : "/get-koin"} title={`${title} | Koinos`} description={description} />
      <article className="container" style={{ paddingTop: "160px", paddingBottom: "80px", maxWidth: "900px", overflowWrap: "anywhere" }}>
        <h1>{title}</h1>
        <section role="alert" aria-labelledby="vortex-pause-title" style={{ border: "3px solid #9a5700", background: "#fff4df", color: "#241600", padding: "24px", margin: "24px 0" }}>
          <h2 id="vortex-pause-title" style={{ color: "#241600" }}>{es ? "Vortex v1 está pausado" : "Vortex v1 is paused"}</h2>
          <p>{description}</p>
          <p>{es ? "No uses Vortex v1. No compres vKOIN ni KOIN envuelto en Ethereum, Base o Solana. No sigas los pasos antiguos de estas guías." : "Do not use Vortex v1. Do not buy vKOIN or wrapped KOIN on Ethereum, Base or Solana. Do not follow older versions of these guides."}</p>
          <a href={NOTICE} style={{ color: "#513300", textDecoration: "underline", fontWeight: 700 }}>{es ? "Leer el aviso oficial de Koinos Network" : "Read the official Koinos Network notice"}</a>
        </section>
        <section aria-labelledby="independent-options">
          <h2 id="independent-options">{es ? "Opciones independientes" : "Independent options"}</h2>
          <p>{es ? "Esta pausa afecta a Vortex v1 y a las rutas de vKOIN de estas guías. No significa que todo el mercado de KOIN esté cerrado." : "This pause affects Vortex v1 and the vKOIN routes in these guides. It does not mean that the entire KOIN market is closed."}</p>
          <p>{es ? "Si ya tienes activos nativos en Koinos, KoinDX es una opción independiente para intercambiarlos. Comprueba los activos y los riesgos del servicio. No uses Vortex v1 para financiar la cuenta." : "If you already hold native assets on Koinos, KoinDX is an independent option for swapping them. Check the assets and service risks. Do not use Vortex v1 to fund the account."}</p>
          <p><a href="https://app.koindx.com/swap">{es ? "Consultar KoinDX (activos nativos de Koinos)" : "Visit KoinDX (native Koinos assets)"}</a></p>
          <p>{es ? "Las instrucciones afectadas permanecerán retiradas hasta una revisión manual. No hay reactivación automática." : "Affected instructions will remain withdrawn until a manual review. There is no automatic reactivation."}</p>
          <Link href={liquidity ? "/get-koin" : "/add-liquidity"}>{es ? "Consultar la otra guía y su aviso" : "View the other guide and its notice"}</Link>
        </section>
      </article>
    </Layout>
  );
}
