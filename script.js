const container = document.getElementById("container-cards");


function gerarCards() {
      const projetos = [
        {
          titulo: "Neo Genesis: Rising",
          status: "Em Desenvolvimento"
        },
        {
          titulo: "Farm.exe",
          status: "Concluído"
        },
        {
          titulo: "Filtro Anti-Bug API",
          status: "Planejado"
        }
      ];
        const cardsHTML = projetos.map(projeto => {
          return `
            <div class="bg-[#000000] border-2 border-[#555555] rounded-xl p-6 shadow-xl flex flex-col justify-between transition-all duration-300 hover:border-[#BDBDBD]">
              <div>
                <h2 class="text-xl font-bold text-[#BDBDBD] mb-4 tracking-wide">
                  ${projeto.titulo}
                </h2>
              </div>
              
              <div class="border-t border-[#333333] my-2"></div>
              
              <div class="flex items-center justify-between mt-2">
                <span class="text-xs uppercase tracking-widest text-[#888888]">Status</span>
                <span class="text-sm font-medium text-[#A0A0A0] bg-[#161616] px-3 py-1 rounded-md border border-[#333333]">
                  ${projeto.status}
                </span>
              </div>
            </div>
          `;
        }).join(""); 
        container.innerHTML = cardsHTML;
      }

gerarCards();
