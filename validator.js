async function validateAddress(address) {
  console.log(`\n🔍 Validation de l'adresse : ${address}...`);
  const response = await fetch(`https://api.mainnet.hiro.so/v2/accounts/${address}`);
  
  if (response.status === 200) {
    console.log(`✅ L'adresse est VALIDE et active sur le réseau.\n`);
  } else {
    console.log(`❌ L'adresse est INVALIDE ou mal formatée.\n`);
  }
}

// Test avec une vraie adresse Stacks
validateAddress('SP3K8BC0PPEVCV7NZ6QSRWPQ2JE9E5B6N3PA0KBR9');
