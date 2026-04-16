/**
 * Test Data - Phone Numbers and User Data
 * Centralized location for all test phone numbers and user data
 */

export const TALK_GROUP_TEST_DATA = {
    standard: {
        name: 'Standard Test Automation TG',
        phoneNumbers: ['7000000012', '7000000014', '7000000016'],
    },
    dispatch: {
        name: 'Dispatch Test Automation TG',
        phoneNumbers: ['7000000013', '7000000015', '7000000017'],
    },
    broadcast: {
        name: 'Broadcast Test Automation TG',
        phoneNumbers: ['7000000018', '7000000019', '7000000020'],
    },
};

// Subscriber test data - Phone number mapping to subscriber names
export const SUBSCRIBER_TEST_DATA = [
    { phoneNumber: '7000000012', name: 'Handset_PTT_Radio_1', corporateName: 'Handset_PTT_Radio_1' },
    { phoneNumber: '7000000013', name: 'Handset_PTT_Radio_2', corporateName: 'Handset_PTT_Radio_2' },
    { phoneNumber: '7000000014', name: 'Cross_carrier_PTT_Radio_1', corporateName: 'Cross_carrier_PTT_Radio_1' },
    { phoneNumber: '7000000015', name: 'Cross_carrier_PTT_Radio_2', corporateName: 'Cross_carrier_PTT_Radio_2' },
    { phoneNumber: '7000000016', name: 'WiFi_PTT_Radio_1', corporateName: 'WiFi_PTT_Radio_1' },
    { phoneNumber: '7000000017', name: 'WiFi_PTT_Radio_2', corporateName: 'WiFi_PTT_Radio_2' },
    { phoneNumber: '7000000018', name: 'Cross_carrier_PTT_Radio_3', corporateName: 'Cross_carrier_PTT_Radio_3' },
    { phoneNumber: '7000000019', name: 'Handset_PTT_Radio_3', corporateName: 'Handset_PTT_Radio_3' },
    { phoneNumber: '7000000020', name: 'WiFi_PTT_Radio_3', corporateName: 'WiFi_PTT_Radio_3' },
];
