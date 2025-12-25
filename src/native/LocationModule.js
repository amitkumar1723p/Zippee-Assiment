import { NativeModules } from 'react-native';

const { LocationModule } = NativeModules;

if (!LocationModule) {
    console.error(
        'LocationModule is not linked. Make sure:\n' +
        '- app is rebuilt\n' +
        '- LocationPackage is added in MainApplication\n'
    );
}

export default LocationModule;
