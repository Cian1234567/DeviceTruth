const statusMessage = document.querySelector("#status");
const records = document.querySelector("#records");
let applicationData = [];

//record entry example for reference when writing functions
//{"id":1,"device_name":"DEV-003","device_manufacturer":"Dell","device_type":"Tablet",
// "encrypted":false,"anti_virus_enabled":true,"updates_pending":4,"health_score":80},

// TODO: fetch data/records.json, validate the response, store the array and render it.
// TODO: add search/filter functions and at least one calculated summary.

async function loadDevices() {
    try {
        const response = await fetch("data/records.json");//fetches data from records.json

        if (!response.ok) {
            throw new Error("Failed to load devices");//error if data not fetched
        }

        applicationData = await response.json();
        applicationData.forEach(device => {
            device.health_score = calcDeviceHealthScore(device);
            device.health_status = deviceHealthStatus(device.health_score);
        });
        console.log(applicationData);

    } catch (error) {
        console.log(error.message);
    }
}
loadDevices();
//basic functions
function getTotalDevices() {
    return applicationData.length;
}

function getdeviceTypes(device_type) {
    let result = applicationData.filter(rs => rs.device_type === device_type);
    return result;
}

function getManufacturer(device_manufacturer) {
    let result = applicationData.filter(rs => rs.device_manufacturer === device_manufacturer);
    return result;
}

function getUnencryptedDevices() {
    let result = applicationData.filter(r => r.encrypted === false)
    return result;
}

function getDevices_without_antivirus() {
    let result = applicationData.filter(r => r.anti_virus_enabled === false)
    return result;
}

function calcDeviceHealthScore(device) {
    //antivirus worth 40,encryption worth 30, no updates needed worth 30, -1.5 points per needed update
    let score = 0;
    let updateScore = 30;
    if(device.encrypted === true ) {
        score += 30;
    }
    if (device.anti_virus_enabled === true) {
        score += 40;
    }
    if(device.updates_pending > 0 ) {
        updateScore -= (device.updates_pending * 1.5);
        if (updateScore < 0) {
            updateScore = 0;
        }
    }
    score += updateScore;
    return score;

}

function deviceHealthStatus(score) {
    if (score === 100) {
        return "Optimal";
    } else if (score >= 80) {
        return "Healthy";
    } else if (score >= 50) {
        return "Warning";
    } else {
        return "Critical";
    }
}

function averageHealthScore() {
    if (applicationData.length === 0) {
        return 0;
    }
    let avg = applicationData.reduce((total, r) => total + (r.health_score / applicationData.length), 0)
    return avg;
}

function getPendingUpdates() {
    
    let result = applicationData.reduce((total, res) => total + (res.updates_pending), 0)
    return result;
}
function getCriticalDevices() {
    let result = applicationData.filter(r => r.health_status === "Critical");
    return result;
}
//Stage one finished

function getDeviceSecurityIssues(device) {
    let issues = []
    if (device.encrypted === false) {
        issues.push("Encryption disabled")
    }
    if (device.anti_virus_enabled === false) {
        issues.push("Anti virus disabled") 
    }
    if (device.updates_pending > 0) {
        issues.push(device.updates_pending + " updates pending")
    }
    return issues;
    
}
function deviceCompliance(device) {
    let issues = getDeviceSecurityIssues(device);
    if (issues.length >0) {
        return false
    }
    if (issues.length === 0) {
        return true
    }
}
function totalCompanyCompliance() {
    if (applicationData.length === 0) {
        return 0;
    }
    let compliantDevices = applicationData.filter( cd => deviceCompliance(device) === true) 
    let percentage = (compliantDevices.length / applicationData.length) * 100;

    return percentage;
}
function rankDevicesBYRisk() {

}