.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1113 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1113 demo

grafico:
	./bin/ara1113 grafico > assets/grafico.svg

serve:
	./bin/ara1113 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1113 grafico > /tmp/ara1113-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1113-grafico-check.svg
	./bin/ara1113 demo > /dev/null
	./bin/ara1113 analyze exemplo/dia.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
