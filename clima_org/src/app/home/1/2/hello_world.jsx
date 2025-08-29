import Image from "next/image";
// Exemplo de lista de 10 objetos com chaves e valores aleatórios de frutas
const frutas = [
  { nome: "Maçã", cor: "Vermelha", peso: 150, doce: true },
  { nome: "Banana", cor: "Amarela", peso: 120, doce: true },
  { nome: "Abacate", cor: "Verde", peso: 300, doce: false },
  { nome: "Uva", cor: "Roxa", peso: 5, doce: true },
  { nome: "Laranja", cor: "Laranja", peso: 180, doce: true },
  { nome: "Limão", cor: "Verde", peso: 80, doce: false },
  { nome: "Manga", cor: "Amarela", peso: 200, doce: true },
  { nome: "Melancia", cor: "Verde", peso: 5000, doce: true },
  { nome: "Kiwi", cor: "Marrom", peso: 75, doce: false },
  { nome: "Morango", cor: "Vermelha", peso: 15, doce: true }
];

export default function HelloWord({param}) {
  const a = param
  
    return (
    <div> 
      {frutas.forEach((fruta, index) => (
        <div key={index} className="border p-4 mb-2">
          <h2 className="font-bold">{fruta.nome === "Banana" ? "Jaca": ""}</h2>
        </div>
      ))}
    </div>
  ); 
}