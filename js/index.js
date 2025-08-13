 async function typewriter() {
            const el = document.getElementById("res");
            const texto = `Quando eu penso em felicidade, o seu rosto é o meu primeiro pensamento.
Cada sorriso seu acende um sol dentro do meu dia.
Nos momentos bons e nos dias difíceis, você é a razão pela qual eu continuo sonhando.
Quero ser abrigo e alegria, paz e festa — tudo o que você precisar.
Te amo mais do que palavras podem contar. Para sempre seu.
— Com todo amor, de Kilmer para Liryel`;

            el.textContent = "";
            el.classList.add("cursor");

            const chars = [...texto.replace(/\r/g, "")];
            for (const ch of chars) {
                if (ch === "\n") {
                    el.appendChild(document.createElement("br"));
                } else {
                    el.append(ch);
                }
                await new Promise(r => setTimeout(r, 35));
            }

            el.classList.remove("cursor");
        }