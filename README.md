
# DeviceTruth

DeviceTruth is a client-side endpoint security assessment and device inventory application designed to help IT professionals identify security weaknesses across organisational devices.

## Features

- Automated device health scoring
- Security risk classification
- Device type and health status filtering
- Dynamic device inventory
- Security summary statistics
- Device registration with form validation
- Responsive user interface
- JSON data loading and error handling

## Technologies

- JavaScript
- HTML5
- CSS3
- JSON

## Health Scoring System

| Security property | Weight |
| Encryption | 30% |
| Antivirus protection | 40% |
| Software updates | 30% |

Devices are classified as Optimal, Healthy, Warning or Critical based on their calculated health score.

## Running Locally

1. Clone or download the repository.
2. Open the project in Visual Studio Code.
3. Launch `index.html` using the Live Server extension.

## Limitations

The application uses simulated device records rather than live endpoint telemetry. Health scores are based on a simplified security assessment model, and newly added records are stored temporarily during the current session.

## Future Improvements

- Real-time endpoint monitoring
- Persistent data storage
- More detailed security assessment criteria
- Security remediation recommendations
- Integration with third-party security APIs

## Author

Cian Dunne — Business Computing student at Technological University Dublin.
