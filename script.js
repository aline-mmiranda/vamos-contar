const cont = document.querySelector('input#contar');
cont.addEventListener('click', contar);

function contar() {
    let ini = document.querySelector('input#ini').value;
    let fim = document.querySelector('input#fim').value;
    let pas = document.querySelector('input#pas').value;

    let res = document.querySelector('div#res');
    res.innerHTML = 'Contando... <br>';

    if (ini.length == 0 || fim.length == 0 || pas.length == 0) {
        alert('ERRO: campo(s) não preenchido(s)!');
    } else {
        let i = Number(ini);
        let f = Number(fim);
        let p = Number(pas);
        res.innerHTML = 'Contando... <br>'

        if (p <= 0) {
            alert('ERRO: campo inválido! Considerar PASSOS = 1.');
            p = 1;
        }
        
        if (i < f) {
            //crescente
                for (let x = i; x < f; x += p) {
                    res.innerHTML += ` ${x} \u{1F449}`;
                }
            } else if (i > f) {
                //decrescente
                for (let x = i; x > f; x -= p) {
                    res.innerHTML += ` ${x} \u{1F449}`;
                }
            } else {
                alert('ERRO: início e fim iguais. Nada para contar!');
            }
            res.innerHTML += ` \u{1F3C1}`;
        }
    } 