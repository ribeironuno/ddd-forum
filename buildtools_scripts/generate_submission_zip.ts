import AdmZip from 'adm-zip';

try {
    const zip = new AdmZip();
    const outputFile = "./submission_g016.zip";
    zip.addLocalFile("./README.PDF", "");
    zip.addLocalFile("./JenkinsFile", "");
    zip.addLocalFolder("./swagger_docs/", "swagger-docs");
    zip.addLocalFolder("./tsdocs/", "tsdocs");
    zip.writeZip(outputFile);
    console.log(`Created ${outputFile} successfully`);
} catch (e) {
    console.log(`Something went wrong. ${e}`);
}