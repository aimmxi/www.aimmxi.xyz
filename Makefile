test:
	hugo server --buildDrafts --cleanDestinationDir --disableFastRender

build:
	@echo "\n-----\nBuilding Site\n-----\n"
	hugo --environment production --minify=false 

	@echo "\n-----\nMinifying Site\n-----\n"
	minify -r -o public/ public/