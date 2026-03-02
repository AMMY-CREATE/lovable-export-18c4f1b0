import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
    children?: ReactNode;
}

interface State {
    hasError: boolean;
    error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Uncaught error:", error, errorInfo);
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: "20px", color: "red", backgroundColor: "white", zIndex: 9999, position: "relative", minHeight: "100vh" }}>
                    <h1>Runtime Error Caught!</h1>
                    <h2>Please tell me what this says:</h2>
                    <pre style={{ whiteSpace: "pre-wrap" }}>{this.state.error?.message}</pre>
                    <pre style={{ whiteSpace: "pre-wrap", fontSize: "12px", marginTop: "20px" }}>{this.state.error?.stack}</pre>
                </div>
            );
        }

        return this.props.children;
    }
}
