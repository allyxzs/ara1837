.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1837 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1837 demo
grafico:
	./bin/ara1837 grafico assets/grafico.svg
serve:
	./bin/ara1837 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1837 grafico /tmp/ara1837-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1837-grafico-check.svg
	./bin/ara1837 demo > /dev/null
	./bin/ara1837 plan exemplo/group.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
