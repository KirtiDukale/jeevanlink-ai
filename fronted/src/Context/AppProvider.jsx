import {
    AuthProvider,
    DonorProvider,
    HospitalProvider,
    AdminProvider,
    EmergencyProvider,
    NotificationProvider,
    CertificateProvider
} from "./index";

const AppProvider = ({ children }) => {

    return (

        <AuthProvider>

            <DonorProvider>

                <HospitalProvider>

                    <AdminProvider>

                        <EmergencyProvider>

                            <NotificationProvider>

                                <CertificateProvider>

                                    {children}

                                </CertificateProvider>

                            </NotificationProvider>

                        </EmergencyProvider>

                    </AdminProvider>

                </HospitalProvider>

            </DonorProvider>

        </AuthProvider>

    );

};

export default AppProvider;