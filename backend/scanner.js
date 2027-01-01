const{Builder,By}=require('selenium-webdriver');

async function ScanWebsite(url){
    if(!url){  
        console.error("URL required to scan the website.");
        return;
    }

    const driverr = await new Builder().forBrowser("chrome").build();

    try{
        await driverr.get(url);

        const title = await driverr.getTitle();
        
        //Headings
        const headings = [];
        const headingElements = await driverr.findElements(By.css("h1, h2, h3, h4, h5, h6"));
        for(const headingElement of headingElements){
            const headingText = await headingElement.getText();
            headings.push(headingText);
        }

        
        // Extract links
        const links = [];
        const linkElements = await driverr.findElements(By.css("a"));

        for (const link of linkElements) {
            links.push({
            text: (await link.getText()) || "",
            href: (await link.getAttribute("href")) || "",
            ariaLabel: (await link.getAttribute("aria-label")) || "",
            title: (await link.getAttribute("title")) || ""
            });
        }


        //Images
        const images = [];
        const imageElements = await driverr.findElements(By.css("img"));
        for(const image of imageElements){
            images.push({
                alt: await image.getAttribute("alt") || "",
                src: await image.getAttribute("src") || ""
            });
        }

        // Form Controls
        const formControls = [];
        const formElements = await driverr.findElements(
            By.css("input, select, textarea, button")
        );

        for (const element of formElements) {
            const id = await element.getAttribute("id");

            let label = "";

            if (id) {
                const labels = await driverr.findElements(
                    By.css(`label[for="${id}"]`)
                );

                if (labels.length > 0) {
                    label = await labels[0].getText();
                }
            }

            const tag = await element.getTagName();

            if (tag === "button") {
                label = await element.getText();
            }

            formControls.push({
                tag: await element.getTagName(),
                type: await element.getAttribute("type") || "",
                id: id || "",
                name: await element.getAttribute("name") || "",
                label
            });
        }

        // Color Extraction
        const colorElements = [];
        const elements = await driverr.findElements(
            By.css("body, h1, h2, h3, p, a, button, input, select, textarea")
        );

        for (const element of elements) {
            const tag = await element.getTagName();
            colorElements.push({
                tag: tag,
                text: await element.getText(),
                color: await element.getCssValue("color"),
                backgroundColor: await element.getCssValue("background-color"),
                ariaLabel: await element.getAttribute("aria-label") || ""
            });
        }

        return {
            title,
            headings,
            links,
            images,
            formControls,
            colorElements

        };

    } finally {
        await driverr.quit();
       }
        
    }
    
    module.exports = ScanWebsite;

