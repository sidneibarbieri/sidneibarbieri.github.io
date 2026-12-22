# Práticas em notebook

Os três cadernos investigam os mesmos registros do capítulo. Execute as células em ordem. A conferência automática compara as respostas ao gabarito antes do exercício final.

## No navegador

Use os links de execução da página do minicurso. A primeira célula baixa o módulo de apoio e os dados sintéticos quando faltam no ambiente.

## Na sua máquina

Na pasta com os arquivos .ipynb e requirements.txt, execute os comandos abaixo.

    python3 -m venv .venv
    .venv/bin/python -m pip install -r requirements.txt
    .venv/bin/jupyter lab

Para trabalhar sem internet após a instalação, mantenha eventos.py junto dos cadernos e extraia aurora-evidencia.zip em ../cenario/saida/. Confira se a pasta contém aurora-telecom.json e gabarito.json. O Kibana e o Hikari são opcionais.
