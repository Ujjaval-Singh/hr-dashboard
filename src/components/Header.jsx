import React, { useState } from 'react'
import { Share2, Download } from 'lucide-react'
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'

export default function Header() {
    const [exporting, setExporting] = useState(false)

    const handleExport = async () => {
        const element = document.querySelector('.app-shell')
        if (!element) return

        setExporting(true)
        try {
            // Hide tooltips and interactive elements that shouldn't be in the PDF
            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                logging: false,
                backgroundColor: '#EEF2F7', // Match body background
                ignoreElements: (el) => {
                    return el.classList.contains('filter-bar') || el.classList.contains('share-btn')
                }
            })

            const imgData = canvas.toDataURL('image/png')
            const pdf = new jsPDF('p', 'mm', 'a4')
            const pdfWidth = pdf.internal.pageSize.getWidth()
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
            pdf.save(`Alight-HR-Dashboard-${new Date().toISOString().split('T')[0]}.pdf`)
        } catch (err) {
            console.error('Failed to export PDF:', err)
            alert('Could not generate PDF. Please try again.')
        } finally {
            setExporting(false)
        }
    }

    return (
        <header className="dashboard-header">
            <div className="header-left">
                <h1 className="header-title">
                    Resource Management <span>Overview</span>
                </h1>
            </div>
            <div className="header-right">
                <button
                    className="share-btn"
                    onClick={handleExport}
                    disabled={exporting}
                >
                    {exporting ? (
                        <>Generating PDF...</>
                    ) : (
                        <>
                            <Share2 size={16} />
                            <span>Share with Manager</span>
                        </>
                    )}
                </button>
                <div style={{ width: '1px', height: '24px', background: '#E2E8F0', margin: '0 8px' }} />
                <AlightLogo />
            </div>
        </header>
    )
}

function AlightLogo() {
    return (
        <div className="alight-logo-wrap">
            {/* Sunrise arc marks */}
            <svg width="54" height="36" viewBox="0 0 54 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M27 34C27 34 6 22 6 12C6 6.477 16.745 2 27 2C37.255 2 48 6.477 48 12C48 22 27 34 27 34Z"
                    fill="none" stroke="#F5A623" strokeWidth="2" opacity="0.15" />
                {/* Arc 1 */}
                <path d="M10 28 Q27 8 44 28" stroke="#F5A623" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                {/* Arc 2 */}
                <path d="M14 33 Q27 16 40 33" stroke="#F5A623" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.75" />
                {/* Arc 3 */}
                <path d="M18 37 Q27 23 36 37" stroke="#F5A623" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />
            </svg>
            <div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1E3A6E', letterSpacing: '-1px', lineHeight: 1 }}>
                    Resouce<span style={{ color: '#F5A623' }}>.</span>
                </div>
                <div style={{ fontSize: '0.58rem', color: '#64748B', fontWeight: 500, letterSpacing: '0.05em', marginTop: 1 }}>
                    SOLUTIONS
                </div>
            </div>
        </div>
    )
}
