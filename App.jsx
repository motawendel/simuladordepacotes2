import { useState } from "react";

const VERDE = "#5cb800";
const VERDE_CLARO = "#e8f5d0";
const PRETO = "#1a1a1a";
const CINZA = "#666666";
const CINZA_CLARO = "#f5f5f5";
const BORDA = "#e0e0e0";

const zonasSobradinho = [
  { zona: "Zona 1", regioes: "Sobradinho II, Fercal, Arapoanga, Varjão", valores: [80, 160, 240] },
  { zona: "Zona 2", regioes: "Planaltina, Lago Norte, Plano Piloto, Itapoã, Paranoá, Cruzeiro, Lago Sul, Candangolândia, Jardim Botânico, São Sebastião, Água Quente", valores: [150, 300, 450] },
  { zona: "Zona 3", regioes: "Park Way, Núcleo Bandeirante, SIA, Sudoeste/Octogonal, Guará, SCIA, Vicente Pires, Águas Claras, Taguatinga, Riacho Fundo I e II, Arniqueira, Sol Nascente, Ceilândia", valores: [220, 440, 660] },
  { zona: "Zona 4", regioes: "Samambaia, Santa Maria, Recanto das Emas, Gama, Brazlândia", valores: [280, 560, 840] },
];

const zonasVet = [
  { zona: "Zona 1", regioes: "Park Way, Lago Sul, Candangolândia, Núcleo Bandeirante, SIA, Cruzeiro, Plano Piloto, Sudoeste/Octogonal, Guará, Jardim Botânico", valor: 65 },
  { zona: "Zona 2", regioes: "Vicente Pires, Riacho Fundo I e II, Águas Claras, Taguatinga, SCIA, Arniqueira, São Sebastião, Lago Norte, Samambaia, Sol Nascente, Recanto das Emas", valor: 110 },
  { zona: "Zona 3", regioes: "Ceilândia, Santa Maria, Gama, Água Quente, Itapoã, Paranoá, Varjão", valor: 145 },
  { zona: "Zona 4", regioes: "Sobradinho, Sobradinho II, Planaltina, Brazlândia, Arapoanga, Fercal", valor: 220 },
];

const zonasNutricao = [
  { zona: "Zona 1", regioes: "Sobradinho II, Fercal, Arapoanga, Varjão", valor: 20 },
  { zona: "Zona 2", regioes: "Planaltina, Lago Norte, Plano Piloto, Itapoã, Paranoá, Cruzeiro, Lago Sul, Candangolândia, Jardim Botânico, São Sebastião, Água Quente", valor: 38 },
  { zona: "Zona 3", regioes: "Park Way, Núcleo Bandeirante, SIA, Sudoeste/Octogonal, Guará, SCIA, Vicente Pires, Águas Claras, Taguatinga, Riacho Fundo I e II, Arniqueira, Sol Nascente, Ceilândia", valor: 55 },
  { zona: "Zona 4", regioes: "Samambaia, Santa Maria, Recanto das Emas, Gama, Brazlândia", valor: 70 },
];

const planos = ["1x por semana", "2x por semana", "3x por semana"];
const treinos = [480, 864, 1224];
const valorPorAula = [120, 108, 102];
const VET = 200;
const NUTRICAO = 200;

const especies = [
  { id: "caes",     label: "🐕 Cães" },
  { id: "gatos",    label: "🐈 Gatos" },
  { id: "aves",     label: "🦜 Aves" },
  { id: "exoticos", label: "🦎 Exóticos" },
];

export default function App() {
  const [especie, setEspecie] = useState("caes");
  const [planoIdx, setPlanoIdx] = useState(0);
  const [zonaW, setZonaW] = useState(0);
  const [zonaV, setZonaV] = useState(0);
  const [zonaN, setZonaN] = useState(0);
  const [modalVet, setModalVet] = useState("online");
  const [modalNut, setModalNut] = useState("online");
  const [modalTreino, setModalTreino] = useState("presencial");
  const [vetAtivo, setVetAtivo] = useState(true);
  const [nutricaoAtiva, setNutricaoAtiva] = useState(true);
  const [treinoAtivo, setTreinoAtivo] = useState(true);

  const deslocW = treinoAtivo && modalTreino === "presencial" ? zonasSobradinho[zonaW].valores[planoIdx] : 0;
  const deslocV = vetAtivo && modalVet === "presencial" ? zonasVet[zonaV].valor : 0;
  const deslocN = nutricaoAtiva && modalNut === "presencial" ? zonasNutricao[zonaN].valor : 0;

  const totalServicos =
    (vetAtivo ? VET : 0) +
    (nutricaoAtiva ? NUTRICAO : 0) +
    (treinoAtivo ? treinos[planoIdx] : 0) +
    deslocW + deslocV + deslocN;
  const marketing = Math.round(totalServicos * 0.10);
  const totalFinal = totalServicos + marketing;

  return (
    <div style={{ minHeight: "100vh", background: "#ffffff", fontFamily: "'DM Sans', sans-serif", color: PRETO, padding: "40px 20px" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Serif+Display&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: 720, margin: "0 auto 40px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: VERDE }} />
          <span style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: VERDE, fontWeight: 600 }}>Wendel Mota · Zootecnista · CRMV 0368/Z</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: VERDE }} />
          <span style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: VERDE, fontWeight: 600 }}>Luiz Fernando · Médico Veterinário · CRMV 04095</span>
        </div>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(26px, 5vw, 40px)", fontWeight: 400, margin: "0 0 8px", color: PRETO, lineHeight: 1.2 }}>
          Simulador de Pacotes
        </h1>
        <p style={{ color: CINZA, fontSize: 12, margin: 0, lineHeight: 1.7 }}>
          <strong style={{ color: PRETO }}>Áreas de atuação:</strong> Medos e fobias · Agressividade · Reatividade · Distúrbios cognitivos em idosos · Pica (Alotriofagia) · Coprofagia · Estereotipias · Ansiedade por separação · Manejo do estresse em cães e gatos · Manejo ambiental, nutricional e alimentar em pets exóticos
        </p>
        <div style={{ marginTop: 20, height: 3, width: 48, background: VERDE, borderRadius: 2 }} />
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto", display: "flex", flexDirection: "column", gap: 20 }}>

        {/* Espécie */}
        <Card label="Espécie">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10 }}>
            {especies.map(e => (
              <button key={e.id} onClick={() => setEspecie(e.id)} style={{
                padding: "12px 8px", borderRadius: 10,
                border: `2px solid ${especie === e.id ? VERDE : BORDA}`,
                background: especie === e.id ? VERDE : "#fff",
                color: especie === e.id ? "#fff" : CINZA,
                fontSize: 13, fontWeight: 600, cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s",
              }}>{e.label}</button>
            ))}
          </div>
        </Card>

        {/* Treinos */}
        <Card label='Sessões de Treinos — realizados pelo Zootecnista Wendel Mota'>
          <Toggle ativo={treinoAtivo} onChange={setTreinoAtivo} label="Sessões de Treinos" />
          {treinoAtivo && (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, margin: "14px 0" }}>
                {planos.map((p, i) => (
                  <button key={i} onClick={() => setPlanoIdx(i)} style={{
                    padding: "14px 10px", borderRadius: 10,
                    border: `2px solid ${planoIdx === i ? VERDE : BORDA}`,
                    background: planoIdx === i ? VERDE : "#fff",
                    color: planoIdx === i ? "#fff" : CINZA,
                    fontSize: 13, fontWeight: 600, cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s",
                  }}>
                    Plano {i + 1}
                    <div style={{ fontSize: 11, fontWeight: 400, marginTop: 3, color: planoIdx === i ? "rgba(255,255,255,0.85)" : "#aaa" }}>{p}</div>
                    <div style={{ fontSize: 11, fontWeight: 400, marginTop: 2, color: planoIdx === i ? "rgba(255,255,255,0.75)" : "#bbb" }}>(R$ {valorPorAula[i]}/aula)</div>
                  </button>
                ))}
              </div>
              <ToggleModal value={modalTreino} onChange={setModalTreino} />
              {modalTreino === "presencial" && (
                <div style={{ marginTop: 14 }}>
                  <SubLabel>Zona do cliente — Treinos (Sobradinho)</SubLabel>
                  {zonasSobradinho.map((z, i) => (
                    <ZonaBtn key={i} zona={z.zona} regioes={z.regioes}
                      valorLabel={`+ R$ ${z.valores[planoIdx]}`}
                      selecionado={zonaW === i} onClick={() => setZonaW(i)} />
                  ))}
                </div>
              )}
            </>
          )}
        </Card>

        {/* Veterinário */}
        <Card label='Consulta Comportamental — realizada pelo Médico Veterinário Luiz Fernando'>
          <Toggle ativo={vetAtivo} onChange={setVetAtivo} label="Consulta Comportamental" />
          {vetAtivo && (
            <>
              <div style={{ marginTop: 14 }}>
                <ToggleModal value={modalVet} onChange={setModalVet} />
              </div>
              {modalVet === "presencial" && (
                <div style={{ marginTop: 14 }}>
                  <SubLabel>Zona do veterinário (SMPW Qd 01 Cj 03) — 1 visita/mês</SubLabel>
                  {zonasVet.map((z, i) => (
                    <ZonaBtn key={i} zona={z.zona} regioes={z.regioes}
                      valorLabel={`+ R$ ${z.valor}`}
                      selecionado={zonaV === i} onClick={() => setZonaV(i)} />
                  ))}
                </div>
              )}
            </>
          )}
        </Card>

        {/* Nutrição */}
        <Card label='Acompanhamento Nutricional — realizado pelo Zootecnista Wendel Mota'>
          <Toggle ativo={nutricaoAtiva} onChange={setNutricaoAtiva} label="Acompanhamento Nutricional" />
          {nutricaoAtiva && (
            <>
              <div style={{ marginTop: 14 }}>
                <ToggleModal value={modalNut} onChange={setModalNut} />
              </div>
              {modalNut === "presencial" && (
                <div style={{ marginTop: 14 }}>
                  <SubLabel>Zona do cliente — Nutrição (Sobradinho) — 1 visita/mês</SubLabel>
                  {zonasNutricao.map((z, i) => (
                    <ZonaBtn key={i} zona={z.zona} regioes={z.regioes}
                      valorLabel={`+ R$ ${z.valor}`}
                      selecionado={zonaN === i} onClick={() => setZonaN(i)} />
                  ))}
                </div>
              )}
            </>
          )}
        </Card>

        {/* Resumo */}
        <div style={{ background: PRETO, borderRadius: 16, overflow: "hidden" }}>
          <div style={{ padding: "20px 24px", borderBottom: "1px solid #333" }}>
            <div style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: VERDE, fontWeight: 600 }}>Composição do Pacote</div>
          </div>
          <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 12 }}>

            {!vetAtivo && !nutricaoAtiva && !treinoAtivo ? (
              <div style={{ textAlign: "center", color: "#666", fontSize: 13, padding: "20px 0" }}>
                Nenhum serviço selecionado
              </div>
            ) : (
              <>
                {vetAtivo && <LinhaResumo label="Veterinário comportamental" sublabel={modalVet} valor={VET} />}
                {nutricaoAtiva && <LinhaResumo label="Nutrição" sublabel={modalNut} valor={NUTRICAO} />}
                {treinoAtivo && <LinhaResumo label={`Treinos (${[4,8,12][planoIdx]}x/mês)`} sublabel={modalTreino} valor={treinos[planoIdx]} />}
                {treinoAtivo && modalTreino === "presencial" && <LinhaResumo label="Deslocamento — Treinos" sublabel={zonasSobradinho[zonaW].zona} valor={deslocW} />}
                {vetAtivo && modalVet === "presencial" && <LinhaResumo label="Deslocamento — Veterinário" sublabel={zonasVet[zonaV].zona} valor={deslocV} />}
                {nutricaoAtiva && modalNut === "presencial" && <LinhaResumo label="Deslocamento — Nutrição" sublabel={zonasNutricao[zonaN].zona} valor={deslocN} />}

                <div style={{ borderTop: "1px solid #2a2d35", paddingTop: 12, marginTop: 4 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 13, color: "#aaa" }}>Subtotal dos serviços</span>
                    <span style={{ fontSize: 14, color: "#aaa" }}>R$ {totalServicos.toLocaleString("pt-BR")}</span>
                  </div>
                </div>

                <div style={{ background: "#1e2430", borderRadius: 10, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <span style={{ fontSize: 13, color: "#e07b00", fontWeight: 600 }}>📣 Caixa de Marketing</span>
                    <span style={{ fontSize: 11, color: "#666", marginLeft: 8 }}>10% sobre os serviços</span>
                  </div>
                  <span style={{ fontSize: 14, color: "#e07b00", fontWeight: 600 }}>R$ {marketing.toLocaleString("pt-BR")}</span>
                </div>

                <div style={{ borderTop: "1px solid #333", paddingTop: 20, marginTop: 4 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <span style={{ fontSize: 13, color: "#888", textTransform: "uppercase", letterSpacing: 1 }}>Total mensal</span>
                    <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 40, color: VERDE, letterSpacing: -1 }}>
                      R$ {totalFinal.toLocaleString("pt-BR")}
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Divisão */}
        <Card label="Divisão entre os profissionais">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
            <ProfCard nome="Zsc. Wendel Mota" itens={[
              ...(treinoAtivo ? [{ label: "Treinos", valor: treinos[planoIdx] }] : []),
              ...(nutricaoAtiva ? [{ label: "Nutrição", valor: NUTRICAO }] : []),
              ...(treinoAtivo && modalTreino === "presencial" ? [{ label: "Desl. treinos", valor: deslocW }] : []),
              ...(nutricaoAtiva && modalNut === "presencial" ? [{ label: "Desl. nutrição", valor: deslocN }] : []),
            ]} />
            <ProfCard nome="M.V. Luiz Fernando" itens={[
              ...(vetAtivo ? [{ label: "Consultas", valor: VET }] : []),
              ...(vetAtivo && modalVet === "presencial" ? [{ label: "Deslocamento", valor: deslocV }] : []),
            ]} />
            <ProfCard nome="📣 Caixa de Marketing" itens={[
              { label: "10% s/ serviços", valor: marketing },
            ]} destaque="#e07b00" />
          </div>
        </Card>

        <div style={{ height: 40 }} />
      </div>
    </div>
  );
}

function Card({ label, children }) {
  return (
    <div style={{ background: "#fff", borderRadius: 16, border: `1.5px solid ${BORDA}`, overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
      <div style={{ padding: "14px 24px", borderBottom: `1.5px solid ${BORDA}`, background: CINZA_CLARO }}>
        <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: CINZA, fontWeight: 600 }}>{label}</div>
      </div>
      <div style={{ padding: "20px 24px" }}>{children}</div>
    </div>
  );
}

function Toggle({ ativo, onChange, label }) {
  return (
    <button onClick={() => onChange(!ativo)} style={{
      display: "flex", alignItems: "center", gap: 10,
      padding: "10px 16px", borderRadius: 10, cursor: "pointer",
      border: `2px solid ${ativo ? VERDE : BORDA}`,
      background: ativo ? VERDE_CLARO : "#fff",
      fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s",
      width: "100%", textAlign: "left",
    }}>
      <div style={{
        width: 36, height: 20, borderRadius: 10,
        background: ativo ? VERDE : "#ccc",
        position: "relative", transition: "background 0.2s", flexShrink: 0,
      }}>
        <div style={{
          width: 14, height: 14, borderRadius: "50%", background: "#fff",
          position: "absolute", top: 3,
          left: ativo ? 18 : 3, transition: "left 0.2s",
        }} />
      </div>
      <span style={{ fontSize: 13, fontWeight: 600, color: ativo ? PRETO : CINZA }}>
        {ativo ? `✅ ${label} incluído` : `➕ Incluir ${label}`}
      </span>
    </button>
  );
}

function SubLabel({ children }) {
  return <div style={{ fontSize: 11, color: "#aaa", marginBottom: 10, letterSpacing: 1, textTransform: "uppercase" }}>{children}</div>;
}

function ToggleModal({ value, onChange }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
      {["online", "presencial"].map(m => (
        <button key={m} onClick={() => onChange(m)} style={{
          padding: "13px", borderRadius: 10,
          border: `2px solid ${value === m ? VERDE : BORDA}`,
          background: value === m ? VERDE : "#fff",
          color: value === m ? "#fff" : CINZA,
          fontSize: 13, fontWeight: 600, cursor: "pointer",
          fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s",
        }}>
          {m === "online" ? "🌐 Online" : "🏠 Presencial"}
        </button>
      ))}
    </div>
  );
}

function ZonaBtn({ zona, regioes, valorLabel, selecionado, onClick }) {
  return (
    <button onClick={onClick} style={{
      width: "100%", padding: "12px 16px", borderRadius: 10,
      border: `2px solid ${selecionado ? VERDE : BORDA}`,
      background: selecionado ? VERDE_CLARO : "#fff",
      color: selecionado ? PRETO : CINZA,
      fontSize: 13, cursor: "pointer", textAlign: "left",
      marginBottom: 8, display: "flex", justifyContent: "space-between",
      alignItems: "center", fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s",
    }}>
      <div>
        <div style={{ fontWeight: 600, marginBottom: 2, color: selecionado ? PRETO : "#444" }}>{zona}</div>
        <div style={{ fontSize: 11, color: "#888", lineHeight: 1.5 }}>{regioes}</div>
      </div>
      <div style={{ fontSize: 14, fontWeight: 700, whiteSpace: "nowrap", marginLeft: 12, color: selecionado ? VERDE : "#aaa" }}>
        {valorLabel}
      </div>
    </button>
  );
}

function LinhaResumo({ label, sublabel, valor }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div>
        <span style={{ fontSize: 14, color: "#ccc" }}>{label}</span>
        {sublabel && <span style={{ fontSize: 11, color: "#666", marginLeft: 8, textTransform: "capitalize" }}>{sublabel}</span>}
      </div>
      <span style={{ fontSize: 14, color: "#fff", fontWeight: 500 }}>R$ {valor}</span>
    </div>
  );
}

function ProfCard({ nome, itens }) {
  const total = itens.reduce((s, item) => s + item.valor, 0);
  return (
    <div style={{ background: CINZA_CLARO, borderRadius: 12, border: `1.5px solid ${BORDA}`, padding: "16px" }}>
      <div style={{ fontSize: 12, color: VERDE, fontWeight: 700, marginBottom: 12, letterSpacing: 1, textTransform: "uppercase" }}>{nome}</div>
      {itens.length === 0 ? (
        <div style={{ fontSize: 12, color: "#aaa" }}>Nenhum serviço neste pacote</div>
      ) : itens.map((item, i) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ fontSize: 12, color: CINZA }}>{item.label}</span>
          <span style={{ fontSize: 12, color: PRETO, fontWeight: 500 }}>R$ {item.valor}</span>
        </div>
      ))}
      {itens.length > 0 && (
        <div style={{ borderTop: `1.5px solid ${BORDA}`, paddingTop: 10, marginTop: 8, display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: 12, color: CINZA }}>Total</span>
          <span style={{ fontSize: 18, fontWeight: 700, color: VERDE }}>R$ {total}</span>
        </div>
      )}
    </div>
  );
}
