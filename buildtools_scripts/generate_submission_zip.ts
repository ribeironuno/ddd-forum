import AdmZip from 'adm-zip';

try {
    const zip = new AdmZip();
    const outputFile = "./2023-2024-MEI-ODSOFT-T016.zip";
    zip.addLocalFile("./README.pdf", "");
    zip.addLocalFile("./JenkinsFile", "");
    zip.addLocalFolder("./swagger_docs/", "swagger-docs");
    zip.addLocalFolder("./tsdocs/", "tsdocs");
    try {
        zip.addLocalFile("/self-assessment-g016.pdf", "");
    } catch (e) {
        console.warn(`The Self Assessment file was not found - Tolerable and ignored.`);
    }
    zip.writeZip(outputFile);
    console.log(`Created ${outputFile} successfully`);
} catch (e) {
    throw new Error(`Something went wrong: ${e.message}`);
}